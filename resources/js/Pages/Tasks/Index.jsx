import { useEffect, useState } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { router } from '@inertiajs/react';
export default function Index({ tasks }) {
  const [items, setItems] = useState(tasks);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editingName, setEditingName] = useState('');
  const [editingPriority, setEditingPriority] = useState(1);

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

  const submitEdit = (e) => {
    e.preventDefault();
    console.log('submit edit')
  };

  const closeEditModal = () => {
    setIsEditModalOpen(false);
    setEditingTaskId(null);
    setEditingName('');
    setEditingPriority(1);
  };

  const openEditModal = (task) => {
    setEditingTaskId(task.id);
    setEditingName(task.name);
    setEditingPriority(task.priority);
    setIsEditModalOpen(true);
  }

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
                              onClick={() => openEditModal(task)}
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

      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 px-4">
          <form
            onSubmit={submitEdit}
            className="w-full max-w-sm rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-2xl shadow-slate-950/70"
          >
            <h3 className="text-lg font-semibold text-white">Modify task</h3>
            <input
              value={editingName}
              onChange={(e) => setEditingName(e.target.value)}
              placeholder="Task name"
              className="mt-4 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
              autoFocus
            />
            <input
              type="number"
              min="1"
              value={editingPriority}
              onChange={(e) => setEditingPriority(e.target.value)}
              placeholder="Priority"
              className="mt-3 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
            />
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                className="rounded-md border border-slate-600 px-3 py-2 text-sm text-slate-200 transition hover:border-slate-500"
              >
                Cancel
              </button>
              <button
                type="submit"
                onClick={closeEditModal}
                className="rounded-md bg-cyan-500 px-3 py-2 text-sm font-medium text-slate-950 transition hover:bg-cyan-400"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}