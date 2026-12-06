import { LuTrendingUp, LuTrendingDown, LuTrash2, LuPencil } from 'react-icons/lu'
import { addThousandsSeperator } from '../../utils/helper'
import { TransactionIcon } from '../TransactionIconPicker'

const TransactionInfoCard = ({ 
  title, 
  icon, 
  date, 
  amount, 
  type, 
  hideDeleteBtn,  
  onEdit,
  onDelete,        
}) => {

  const getAmountStyles = () =>
    type === "income" ? "bg-green-50 text-green-500" : "bg-red-50 text-red-500";
  
  return ( 
    <div className="group relative flex items-center gap-4 mt-2 p-3 rounded-lg hover:bg-gray-100/60">
      <div className="w-12 h-12 flex items-center justify-center text-xl text-gray-800 bg-gray-200 rounded-full">
        <TransactionIcon icon={icon} className="size-6" />
      </div>
      <div className="flex min-w-0 flex-1 items-center justify-between gap-2">
        <div className="min-w-0">
            <p className="break-words text-sm text-gray-700 font-medium">{title}</p>
            <p className="text-xs text-gray-400 mt-1">{date}</p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {onEdit && (
            <button
              type="button"
              className="rounded-md p-1.5 text-gray-600 hover:bg-purple-50 hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-violet-600"
              aria-label={`Edit ${title}`}
              title={`Edit ${type}`}
              onClick={onEdit}
            >
              <LuPencil size={16} aria-hidden="true" />
            </button>
          )}
          {!hideDeleteBtn && onDelete && (
              <button 
                className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                onClick={onDelete}
              >
                <LuTrash2 size={18} />
              </button>
          )}
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-md ${getAmountStyles()}`}>
            <h6 className="text-xs font-medium">
                {type === "income" ? "+" : "-"} ${addThousandsSeperator(amount)}
            </h6>
            {type === "income" ? <LuTrendingUp/> : <LuTrendingDown/>}
          </div>
        </div>        
      </div>
    </div>
  );  
}

export default TransactionInfoCard