import { useState, useRef, useEffect } from 'react';
import { Send, Bot, Zap, RefreshCw } from 'lucide-react';
import { SYSTEM_PROMPT } from '../data/mockData';

const QUICK_PROMPTS = [
  'What is my leave balance?',
  'Break down my salary components',
  'Am I eligible for sabbatical?',
  'What are the WFH rules?',
  'How do I claim health insurance?',
  'When is the next performance review?',
];

function formatMessage(text) {
  const lines = text.split('\n');
  return lines.map((line, i) => {
    if (line.startsWith('**') && line.endsWith('**')) {
      return <p key={i} style={{ fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>{line.slice(2, -2)}</p>;
    }
    if (line.startsWith('- ') || line.startsWith('• ')) {
      return <li key={i} style={{ marginLeft: 16, marginBottom: 3, color: 'var(--text-secondary)' }}>{line.slice(2)}</li>;
    }
    if (/^\d+\)/.test(line)) {
      return <li key={i} style={{ marginLeft: 16, marginBottom: 3, listStyleType: 'decimal', color: 'var(--text-secondary)' }}>{line.replace(/^\d+\)\s*/, '')}</li>;
    }
    if (line.trim() === '') return <br key={i} />;
    return <p key={i} style={{ marginBottom: 4 }}>{line}</p>;
  });
}

const INITIAL_MSG = {
  id: 0,
  role: 'assistant',
  content: `Hi there! 👋 I'm **NexusHR AI**, your intelligent HR assistant.\n\nI can help you with:\n- **Leave** balances, applications, and policies\n- **Payroll** breakdowns and salary queries\n- **Benefits** — health, dental, wellness, and more\n- **Attendance**, WFH rules, and flex hours\n- **Career growth**, promotions, and performance\n- **Onboarding** and training resources\n\nWhat would you like to know today?`,
  time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
};

export default function ChatPage({ currentUser }) {
  const [messages, setMessages] = useState([INITIAL_MSG]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [totalTokens, setTotalTokens] = useState(0);
  const bottomRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const buildSystemPrompt = () => {
    return `${SYSTEM_PROMPT}

CURRENT LOGGED-IN EMPLOYEE:
Name: ${currentUser.name}
Department: ${currentUser.dept}
Level: ${currentUser.level}
Tenure: ${currentUser.tenure}
Role: ${currentUser.role}
Leave Balance: Annual: ${currentUser.leaveBalance.annual} days | Sick: ${currentUser.leaveBalance.sick} days | Casual: ${currentUser.leaveBalance.casual} days
Annual CTC: ₹${(currentUser.salary / 100000).toFixed(1)}L
Performance Rating: ${currentUser.rating}
Manager: [Direct Manager Name]`;
  };

  const sendMessage = async (text) => {
    const userText = text || input.trim();
    if (!userText || loading) return;
    setInput('');

    const userMsg = { id: Date.now(), role: 'user', content: userText, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setLoading(true);

    try {
      const apiMessages = newMessages.filter(m => m.id !== 0).map(m => ({ role: m.role, content: m.content }));
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: buildSystemPrompt(),
          messages: apiMessages,
        }),
      });
      const data = await res.json();
      const reply = data.content?.[0]?.text || 'Sorry, I encountered an issue. Please try again.';
      setTotalTokens(t => t + (data.usage?.input_tokens || 0) + (data.usage?.output_tokens || 0));
      setMessages(prev => [...prev, {
        id: Date.now(), role: 'assistant', content: reply,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }]);
    } catch (e) {
      setMessages(prev => [...prev, {
        id: Date.now(), role: 'assistant',
        content: 'I\'m having trouble connecting right now. Please check your API configuration or try again shortly.',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }]);
    }
    setLoading(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  const clearChat = () => setMessages([INITIAL_MSG]);

  return (
    <div className="page-content fade-up" style={{ padding: '20px 28px', display: 'flex', gap: 20, height: 'calc(100vh - 60px)' }}>
      {/* Chat Area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <div className="chat-window" style={{ flex: 1 }}>
          <div className="chat-header">
            <div style={{
              width: 36, height: 36, borderRadius: '50%',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 15px rgba(99,102,241,0.4)',
            }}>
              <Bot size={18} color="white" />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14 }}>NexusHR AI</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: 'var(--text-muted)' }}>
                <span className="chat-status" />
                Active · Claude Sonnet 4 · Personalized for {currentUser.name.split(' ')[0]}
              </div>
            </div>
            <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
              <button className="btn btn-secondary btn-sm btn-icon" onClick={clearChat} title="Clear chat">
                <RefreshCw size={13} />
              </button>
            </div>
          </div>

          <div className="chips">
            {QUICK_PROMPTS.map(p => (
              <div key={p} className="chip" onClick={() => sendMessage(p)}>{p}</div>
            ))}
          </div>

          <div className="chat-messages">
            {messages.map(msg => (
              <div key={msg.id} className={`message ${msg.role === 'user' ? 'user' : ''}`}>
                <div className={`msg-avatar ${msg.role === 'user' ? 'user' : ''}`}>
                  {msg.role === 'user' ? currentUser.avatar : 'AI'}
                </div>
                <div>
                  <div className="msg-bubble">
                    {msg.role === 'assistant' ? formatMessage(msg.content) : <p>{msg.content}</p>}
                  </div>
                  <div className="msg-time">{msg.time}</div>
                </div>
              </div>
            ))}
            {loading && (
              <div className="message">
                <div className="msg-avatar">AI</div>
                <div>
                  <div className="msg-bubble">
                    <div className="typing-indicator">
                      <div className="typing-dot" />
                      <div className="typing-dot" />
                      <div className="typing-dot" />
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="chat-input-area">
            <textarea
              ref={textareaRef}
              className="chat-textarea"
              placeholder="Ask anything about HR policies, leave, payroll…"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={1}
            />
            <button className="btn btn-primary btn-icon" onClick={() => sendMessage()} disabled={loading || !input.trim()}>
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Side Panel */}
      <div style={{ width: 260, display: 'flex', flexDirection: 'column', gap: 14 }}>
        {/* Employee Profile */}
        <div className="card">
          <div style={{ textAlign: 'center', paddingBottom: 16, borderBottom: '1px solid var(--border)', marginBottom: 14 }}>
            <div className={`avatar lg ${currentUser.avatarColor}`} style={{ margin: '0 auto 10px' }}>{currentUser.avatar}</div>
            <div style={{ fontWeight: 700, fontSize: 14 }}>{currentUser.name}</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 6 }}>{currentUser.dept} · {currentUser.level}</div>
            <span className="badge green" style={{ fontSize: 10 }}>{currentUser.rating}</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[
              { label: 'Annual Leave', value: `${currentUser.leaveBalance.annual} days` },
              { label: 'Sick Leave', value: `${currentUser.leaveBalance.sick} days` },
              { label: 'Casual Leave', value: `${currentUser.leaveBalance.casual} days` },
              { label: 'Tenure', value: currentUser.tenure },
              { label: 'CTC', value: `₹${(currentUser.salary / 100000).toFixed(1)}L` },
            ].map(item => (
              <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                <span style={{ color: 'var(--text-muted)' }}>{item.label}</span>
                <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Session Stats */}
        <div className="card">
          <div className="card-title" style={{ marginBottom: 12 }}>Session</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[
              { label: 'Messages', value: messages.length - 1 },
              { label: 'AI Responses', value: messages.filter(m => m.role === 'assistant').length - 1 },
              { label: 'Tokens Used', value: totalTokens.toLocaleString() },
            ].map(item => (
              <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                <span style={{ color: 'var(--text-muted)' }}>{item.label}</span>
                <span style={{ color: 'var(--text-primary)', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="card">
          <div className="card-title" style={{ marginBottom: 12 }}>Quick Links</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {[
              { label: '📅 Apply for Leave', hint: 'hr.nexuscorp.in/leave' },
              { label: '💰 View Payslip', hint: 'hr.nexuscorp.in/payroll' },
              { label: '🏥 Raise a Claim', hint: 'hr.nexuscorp.in/claims' },
              { label: '📋 Performance Review', hint: 'hr.nexuscorp.in/reviews' },
            ].map(link => (
              <div key={link.label} style={{ padding: '7px 10px', background: 'var(--bg-elevated)', borderRadius: 8, cursor: 'pointer' }}
                onClick={() => sendMessage(`Tell me how to ${link.label.replace(/^.{2}\s/, '')}`)}>
                <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-secondary)' }}>{link.label}</div>
                <div style={{ fontSize: 10, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{link.hint}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
