import { ArrowRight, Bot, Send, X } from 'lucide-react';
import { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { products } from '../data/catalog';

export default function AIAssistant() {
  const { assistantOpen, setAssistantOpen } = useShop();
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Hi! Tell me your sport, level and budget. I’ll narrow down the right gear.' },
  ]);

  if (!assistantOpen) return null;

  const submit = (event) => {
    event.preventDefault();
    const text = message.trim();
    if (!text) return;
    const lowerText = text.toLowerCase();
    const budgetMatch = lowerText.match(/(?:under|below|budget)\s*(?:₹|rs\.?\s*)?(\d+)/);
    const budget = budgetMatch ? Number(budgetMatch[1]) : null;
    const categoryMatch = ['cricket', 'running', 'football', 'badminton', 'basketball', 'gym', 'tennis', 'cycling', 'swimming', 'volleyball', 'hockey', 'boxing', 'table tennis', 'yoga', 'outdoor', 'sportswear']
      .find((category) => lowerText.includes(category));
    const matches = products
      .filter((product) =>
        (!categoryMatch || product.category.toLowerCase() === categoryMatch) &&
        (!budget || product.price <= budget),
      )
      .slice(0, 3);
    const answer = matches.length
      ? `Best matches: ${matches.map((product) => `${product.name} (${new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(product.price)})`).join(', ')}. Open the shop and add the one that fits your level.`
      : 'I could not find an exact match. Try a category such as Cricket or Running, or increase your budget.';
    setMessages((current) => [
      ...current,
      { role: 'user', text },
      {
        role: 'assistant',
        text: answer,
      },
    ]);
    setMessage('');
  };

  return (
    <aside className="assistant-panel" aria-label="SPORTZONE shopping assistant">
      <div className="assistant-header">
        <div>
          <span className="assistant-icon"><Bot size={18} /></span>
          <div>
            <strong>SPORTZONE AI</strong>
            <p><span /> Gear recommendation assistant</p>
          </div>
        </div>
        <button type="button" onClick={() => setAssistantOpen(false)} aria-label="Close assistant">
          <X size={20} />
        </button>
      </div>
      <div className="assistant-messages">
        {messages.map((item, index) => (
          <div className={`chat-message ${item.role}`} key={`${item.role}-${index}`}>
            {item.text}
          </div>
        ))}
      </div>
      <div className="prompt-chips">
        {['Beginner cricket kit', 'Running under ₹3000', 'Gym essentials'].map((prompt) => (
          <button type="button" key={prompt} onClick={() => setMessage(prompt)}>
            {prompt} <ArrowRight size={13} />
          </button>
        ))}
      </div>
      <form className="assistant-form" onSubmit={submit}>
        <input
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Ask about sports gear..."
          aria-label="Message shopping assistant"
        />
        <button type="submit" aria-label="Send message"><Send size={18} /></button>
      </form>
    </aside>
  );
}
