import { useState } from "react";

export default function IdeaGenerator() {
  const [type, setType] = useState("");
  const [language, setLanguage] = useState("");
  const [market, setMarket] = useState("");
  const [tone, setTone] = useState("");
  const [count, setCount] = useState("3");
  const [ideas, setIdeas] = useState([]);

  const generateIdeas = () => {
    const generated = Array.from({ length: parseInt(count) }, (_, i) => `فكرة ${i + 1} - (${type} / ${market} / ${language} / ${tone})`);
    setIdeas(generated);
  };

  return (
    <div style={{ maxWidth: '600px', margin: 'auto', padding: '1rem', direction: 'rtl' }}>
      <h1 style={{ textAlign: 'center' }}>🎯 توليد أفكار بالذكاء الاصطناعي</h1>

      <select onChange={e => setType(e.target.value)} defaultValue="">
        <option value="" disabled>اختر نوع الفكرة</option>
        <option value="محتوى">محتوى سوشيال ميديا</option>
        <option value="إعلان">حملة إعلانية</option>
        <option value="فيديو">سكريبت فيديو</option>
        <option value="منتج">فكرة منتج / خدمة</option>
        <option value="مشروع">مشروع ناشئ</option>
      </select>

      <select onChange={e => setLanguage(e.target.value)} defaultValue="">
        <option value="" disabled>اختر اللغة</option>
        <option value="عربي">عربي</option>
        <option value="إنجليزي">إنجليزي</option>
      </select>

      <select onChange={e => setMarket(e.target.value)} defaultValue="">
        <option value="" disabled>اختر السوق</option>
        <option value="مصر">مصر</option>
        <option value="الخليج">الخليج</option>
        <option value="عالمي">عالمي</option>
      </select>

      <select onChange={e => setTone(e.target.value)} defaultValue="">
        <option value="" disabled>اختر الأسلوب</option>
        <option value="بسيط">بسيط</option>
        <option value="ملهم">ملهم</option>
        <option value="احترافي">احترافي</option>
        <option value="ترفيهي">ترفيهي</option>
      </select>

      <select onChange={e => setCount(e.target.value)} defaultValue="3">
        <option value="3">3</option>
        <option value="5">5</option>
        <option value="10">10</option>
      </select>

      <button style={{ display: 'block', width: '100%', marginTop: '1rem' }} onClick={generateIdeas}>
        ✨ توليد الأفكار
      </button>

      {ideas.length > 0 && (
        <div style={{ marginTop: '1rem' }}>
          {ideas.map((idea, i) => (
            <div key={i} style={{ background: '#eee', padding: '0.5rem', borderRadius: '6px', marginTop: '0.5rem' }}>
              {idea}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
