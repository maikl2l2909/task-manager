import { useEffect, useState } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { router } from '@inertiajs/react';
export default function Index({ tasks }) {
  const [items, setItems] = useState(tasks);

  const onDragEnd = (result) => {
    if (!result.destination) return;

    const reordered = Array.from(items);
    const [moved] = reordered.splice(result.source.index, 1);
    reordered.splice(result.destination.index, 0, moved);

    setItems(reordered);

    router.post('/tasks/reorder', {
      order: reordered.map((t) => t.id),
    }, { preserveScroll: true, preserveState: true, only: [] });
  };

  const handleDelete = (taskId) => {
    if (window.confirm('Do you want to delete?')) {
      setItems(tasks.filter((task) => task.id !== taskId))
      router.delete(`/tasks/${taskId}`);
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-10 text-slate-100">
    <div className="mx-auto max-w-3xl">
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="relative mt-8 pl-10">
          <div className="pointer-events-none absolute bottom-0 left-4 top-0 w-px bg-slate-700" />
          <Droppable droppableId="tasks">
            {(provided) => (
              <ul
                ref={provided.innerRef}
                {...provided.droppableProps}
                className="m-0 list-none p-0"
              >
                {items.map((task, index) => (
                  <Draggable key={task.id} draggableId={String(task.id)} index={index}>
                    {(provided, snapshot) => (
                      <li
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        style={provided.draggableProps.style}
                        className={`group relative mb-4 rounded-xl border bg-slate-900/90 p-4 shadow-lg shadow-slate-950/40 ${
                          snapshot.isDragging
                            ? 'z-50 border-cyan-400/60 shadow-2xl'
                            : 'border-slate-800 hover:border-cyan-500/60'
                        }`}
                      >
                        <span className="absolute -left-[2.15rem] top-5 h-4 w-4 rounded-full border-2 border-slate-950 bg-cyan-400 shadow-[0_0_0_4px] shadow-slate-950" />
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-xs uppercase tracking-[0.2em] text-cyan-300">Priority #{task.priority}</p>
                            <p className="mt-1 text-base text-slate-100">{task.name}</p>
                          </div>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              // onClick={() => openEditModal(task)}
                              className="rounded-md border border-slate-600 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-cyan-400 hover:text-cyan-300"
                            >
                              Modify
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete(task.id)}
                              className="rounded-md border border-rose-500/40 px-3 py-1.5 text-xs font-medium text-rose-300 transition hover:bg-rose-500/10"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      </li>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </ul>
            )}
          </Droppable>
        </div>
      </DragDropContext>
    </div>
    </div>
  )
}