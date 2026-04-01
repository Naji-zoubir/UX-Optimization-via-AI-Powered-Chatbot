"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { FiTrash2, FiPlus, FiLoader, FiArrowLeft } from 'react-icons/fi';
import styles from './page.module.css';

export default function AdminDashboard() {
  const [faqs, setFaqs] = useState([]);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);

  useEffect(() => {
    fetchFaqs();
  }, []);

  const fetchFaqs = async () => {
    setIsFetching(true);
    try {
      const res = await fetch('/api/admin/faq');
      const data = await res.json();
      if (data.faqs) setFaqs(data.faqs);
    } catch (e) {
      console.error(e);
    }
    setIsFetching(false);
  };

  const handleAddFaq = async (e) => {
    e.preventDefault();
    if (!question || !answer) return;
    
    setIsLoading(true);
    try {
      const res = await fetch('/api/admin/faq', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, answer })
      });
      
      if (res.ok) {
        setQuestion("");
        setAnswer("");
        fetchFaqs(); // refresh the list
      } else {
        const err = await res.json();
        alert("Failed to save: " + err.error);
      }
    } catch (error) {
      console.error(error);
    }
    setIsLoading(false);
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this FAQ?")) return;
    try {
      await fetch('/api/admin/faq', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });
      fetchFaqs(); // refresh list
    } catch (e) {
      console.error("Delete failed", e);
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.logo}>
          <Link href="/" className={styles.backBtn}><FiArrowLeft /> Back to site</Link>
          <h2>Knowledge Base Admin</h2>
        </div>
      </header>
      
      <main className={styles.main}>
        <div className={styles.card}>
          <h3>Add New FAQ</h3>
          <p className={styles.description}>
            Adding an FAQ here will automatically generate a Gemini Vector Embedding and populate the Supabase DB.
          </p>
          <form className={styles.form} onSubmit={handleAddFaq}>
            <div className={styles.inputGroup}>
              <label>Question</label>
              <input 
                value={question} 
                onChange={e => setQuestion(e.target.value)} 
                placeholder="e.g., What are your opening hours?"
                required
              />
            </div>
            <div className={styles.inputGroup}>
              <label>Answer</label>
              <textarea 
                value={answer} 
                onChange={e => setAnswer(e.target.value)} 
                placeholder="Write a clear and helpful answer..."
                rows={4}
                required
              />
            </div>
            <button type="submit" className={styles.primaryBtn} disabled={isLoading}>
              {isLoading ? <><FiLoader className={styles.spinner} /> Saving...</> : <><FiPlus /> Add to Knowledge Base</>}
            </button>
          </form>
        </div>

        <div className={styles.listSection}>
          <div className={styles.listHeader}>
            <h3>Active FAQs</h3>
            <span className={styles.badge}>{faqs.length} Total</span>
          </div>
          
          {isFetching ? (
            <div className={styles.loadingState}>Loading FAQs...</div>
          ) : faqs.length === 0 ? (
            <div className={styles.emptyState}>No FAQs added yet. Your chatbot is thirsty for knowledge!</div>
          ) : (
            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Question</th>
                    <th>Answer</th>
                    <th className={styles.actionsBox}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {faqs.map((faq) => (
                    <tr key={faq.id}>
                      <td className={styles.qCol}><strong>{faq.question}</strong></td>
                      <td className={styles.aCol}>{faq.answer.substring(0, 100)}{faq.answer.length > 100 ? "..." : ""}</td>
                      <td className={styles.actionsBox}>
                        <button className={styles.deleteBtn} onClick={() => handleDelete(faq.id)}>
                          <FiTrash2 /> Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
