const DeleteAlert = ({content, onDelete}) => {
  return (
    <div>
       <p className="text-sm">{content}</p>
       <div className="flex justify-end mt-6">
        <button
           type="button"
           className="rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-800 transition-colors hover:bg-red-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 dark:border-red-400/30 dark:bg-red-950/40 dark:text-red-200 dark:hover:bg-red-950/70"
           onClick={onDelete}
        >
            Delete
        </button>   

       </div>
    </div>
  )
}

export default DeleteAlert
