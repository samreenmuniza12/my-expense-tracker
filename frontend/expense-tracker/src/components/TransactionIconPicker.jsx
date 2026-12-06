import { useEffect, useId, useRef, useState } from 'react';
import {
  LuBadgeDollarSign, LuBriefcaseBusiness, LuCar, LuCoffee, LuGift,
  LuGraduationCap, LuHeartPulse, LuHouse, LuImage, LuLaptop, LuPiggyBank,
  LuPlane, LuReceipt, LuShoppingCart, LuSmartphone, LuUtensils, LuWallet, LuZap,
} from 'react-icons/lu';

const ICONS = [
  { id: 'icon:salary', label: 'Salary', Icon: LuBadgeDollarSign },
  { id: 'icon:work', label: 'Work', Icon: LuBriefcaseBusiness },
  { id: 'icon:freelance', label: 'Freelance', Icon: LuLaptop },
  { id: 'icon:savings', label: 'Savings', Icon: LuPiggyBank },
  { id: 'icon:gift', label: 'Gifts', Icon: LuGift },
  { id: 'icon:home', label: 'Housing', Icon: LuHouse },
  { id: 'icon:bills', label: 'Bills', Icon: LuReceipt },
  { id: 'icon:utilities', label: 'Utilities', Icon: LuZap },
  { id: 'icon:groceries', label: 'Groceries', Icon: LuShoppingCart },
  { id: 'icon:food', label: 'Food', Icon: LuUtensils },
  { id: 'icon:coffee', label: 'Coffee', Icon: LuCoffee },
  { id: 'icon:transport', label: 'Transport', Icon: LuCar },
  { id: 'icon:travel', label: 'Travel', Icon: LuPlane },
  { id: 'icon:health', label: 'Health', Icon: LuHeartPulse },
  { id: 'icon:education', label: 'Education', Icon: LuGraduationCap },
  { id: 'icon:phone', label: 'Phone', Icon: LuSmartphone },
];

export const TransactionIcon = ({ icon, className, fallback: Fallback = LuWallet }) => {
  const selected = ICONS.find(({ id }) => id === icon);
  if (selected) return <selected.Icon aria-hidden="true" className={className} />;

  if (icon && !icon.startsWith('icon:')) {
    return <img src={icon} alt="" className={className} />;
  }

  return <Fallback aria-hidden="true" className={className} />;
};

const TransactionIconPicker = ({ icon, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const pickerId = useId();
  const pickerRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const dismissOnOutsideClick = (event) => {
      if (!pickerRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('click', dismissOnOutsideClick, true);
    return () => document.removeEventListener('click', dismissOnOutsideClick, true);
  }, [isOpen]);

  const closePicker = () => {
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div
      ref={pickerRef}
      className="relative mb-6"
      onKeyDown={(event) => {
        if (isOpen && event.key === 'Escape') {
          event.stopPropagation();
          closePicker();
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        className="flex cursor-pointer items-center gap-4 rounded-lg text-gray-800 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
        aria-expanded={isOpen}
        aria-controls={isOpen ? pickerId : undefined}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="flex size-12 items-center justify-center rounded-lg bg-purple-50 text-primary">
          <TransactionIcon icon={icon} className="size-6" fallback={LuImage} />
        </span>
        {icon ? 'Change Icon' : 'Pick Icon'}
      </button>

      {isOpen && (
        <ul
          id={pickerId}
          aria-label="Transaction icons"
          className="absolute inset-x-0 top-full z-10 mt-2 grid max-h-[min(16rem,45dvh)] grid-cols-2 gap-2 overflow-y-auto overscroll-contain rounded-lg border border-gray-200 bg-white p-2 shadow-lg sm:grid-cols-4"
        >
          {ICONS.map(({ id, label, Icon }) => (
            <li key={id}>
              <button
                type="button"
                aria-pressed={icon === id}
                className="flex w-full cursor-pointer flex-col items-center gap-1.5 rounded-md px-2 py-2 text-xs font-medium text-gray-700 hover:bg-purple-50 hover:text-violet-700 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-violet-600 aria-pressed:bg-purple-100 aria-pressed:text-violet-800"
                onClick={() => {
                  onSelect(id);
                  closePicker();
                }}
              >
                <Icon aria-hidden="true" className="size-5" />
                {label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TransactionIconPicker;
