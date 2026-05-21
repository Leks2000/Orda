import { CSS } from '@dnd-kit/utilities'
import { useSortable } from '@dnd-kit/sortable'

export default function TaskItem({ task, onStatus }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: task.id })
  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`rounded-xl border px-[14px] py-3 ${isDragging ? 'border-[#111]' : 'border-[#E0E0E0]'}`}
    >
      <div className='flex items-center gap-2'>
        <button {...attributes} {...listeners} className='h-[14px] w-[14px] rounded-[4px] border border-[#111]'> </button>
        <div className={`flex-1 text-[12px] font-semibold ${task.status === 'done' ? 'text-[#CCC] line-through' : ''}`}>{task.title}</div>
      </div>
      <div className='mt-2 flex gap-1'>
        {['now', 'in_progress', 'later', 'done'].map((status) => (
          <button key={status} onClick={() => onStatus(task.id, status)} className='rounded-full border border-[#111] px-2 py-0.5 text-[10px]'>
            {status}
          </button>
        ))}
      </div>
    </div>
  )
}
