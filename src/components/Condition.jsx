import { useDemo } from '../store.jsx';
import { Icon } from './ui.jsx';

const TEXT = {
  en: {
    pending: ['Conditional', 'Lend only after an original bank statement confirms page 4. The inserted Tk 50,000 is already left out of income.'],
    explained: ['Flag 1 explained', 'The officer marked the balance break as explained; the reason is in the audit log. The Tk 50,000 stays out of income.'],
  },
  bn: {
    pending: ['শর্তসাপেক্ষ', 'ব্যাংকের মূল স্টেটমেন্টে পৃষ্ঠা ৪ নিশ্চিত হওয়ার পরই ঋণ বিতরণ। বসানো ৫০,০০০ টাকা আয় থেকে আগেই বাদ দেওয়া হয়েছে।'],
    explained: ['সতর্কতা ১ ব্যাখ্যা করা হয়েছে', 'অফিসার ব্যালান্সের অসংগতির ব্যাখ্যা গ্রহণ করেছেন; কারণ অডিট লগে আছে। ৫০,০০০ টাকা আয়ের বাইরেই থাকছে।'],
  },
};

// The recommendation depends on flag 1 (the edited statement), so say so next to it.
export default function Condition({ lang = 'en' }) {
  const { flagStatus } = useDemo();
  const state = flagStatus[1] === 'explained' ? 'explained' : 'pending';
  const [label, text] = TEXT[lang][state];
  return (
    <div className={`condition condition-${state}`} lang={lang}>
      <strong><Icon name={state === 'pending' ? 'alert' : 'check'} size={14} /> {label}</strong>
      <span>{text}</span>
    </div>
  );
}
