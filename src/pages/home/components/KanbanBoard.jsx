import { useState, useEffect, useRef } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { useLocation } from "react-router-dom";
import { kanbanService } from "../services/KanbanService";
import {
  XMarkIcon,
  TrashIcon,
  PlusIcon,
  CheckCircleIcon,
  ClockIcon,
  EyeIcon,
  PencilSquareIcon,
  TagIcon,
  ChatBubbleLeftEllipsisIcon,
  UserIcon,
} from "@heroicons/react/24/outline";

const COLUMNS = [
  { id: "todo", label: "À faire", dotClass: "bg-[#7a90aa]", countClass: "bg-[#eef1f7] text-[#7a90aa]" },
  { id: "doing", label: "En cours", dotClass: "bg-[#e89c2f]", countClass: "bg-[#fef3e2] text-[#b97c20]" },
  { id: "review", label: "En revue", dotClass: "bg-[#2563eb]", countClass: "bg-[#eff6ff] text-[#1d4ed8]" },
  { id: "done", label: "Terminé", dotClass: "bg-[#2e7d5e]", countClass: "bg-[#e8f5ef] text-[#2e7d5e]" },
];

const PRIORITY_DOT = { high: "bg-[#e24b4a]", medium: "bg-[#e89c2f]", low: "bg-[#2e7d5e]" };
const PRIORITY_OPTS = [
  { v: "high", l: "🔴 Haute" },
  { v: "medium", l: "🟡 Moyenne" },
  { v: "low", l: "🟢 Faible" },
];
const COL_LEFT_BORDER = {
  doing: "border-l-[3px] border-l-[#e89c2f]",
  review: "border-l-[3px] border-l-[#2563eb]",
};

 
function TicketModal({ task, token, demandeId, onClose, onSaved, onDeleted }) {
  const [title, setTitle] = useState(task.title);
  const [notes, setNotes] = useState(task.notes ?? "");
  const [tag, setTag] = useState(task.tag ?? "Tâche");
  const [priority, setPriority] = useState(task.priority);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const dirty = title !== task.title || notes !== (task.notes ?? "") ||
    tag !== task.tag || priority !== task.priority;

  const save = async () => {
    setSaving(true);
    try {
      const updated = await kanbanService.update(token, demandeId, task.id, { title, notes, tag, priority });
      onSaved(updated);
      onClose();
    } catch (e) {
      alert(e.message);
    } finally {
      setSaving(false);
    }
  };

  const del = async () => {
    if (!window.confirm("Supprimer cette tâche ?")) return;
    setDeleting(true);
    try {
      await kanbanService.remove(token, demandeId, task.id);
      onDeleted(task.id);
      onClose();
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
         
        <div className="bg-gradient-to-br from-[#1b3a6b] to-[#2a52a0] px-6 py-4 flex items-center justify-between">
          <div className="font-serif text-lg font-bold text-white">Détail de la tâche</div>
          <button onClick={onClose} className="text-white/60 hover:text-white text-xl font-bold bg-transparent border-none cursor-pointer"><XMarkIcon className="w-5 h-5" /></button>
        </div>

        <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
           
          <div>
            <label className="block text-xs font-bold text-[#1b3a6b] mb-1.5 uppercase tracking-wide">Titre</label>
            <input
              className="w-full border border-[#d1d9e6] rounded-lg px-3 py-2.5 text-sm text-[#1e2d40] outline-none focus:border-[#2e7d5e] bg-[#f8fafc]"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

           
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#1b3a6b] mb-1.5 uppercase tracking-wide">Tag</label>
              <input
                className="w-full border border-[#d1d9e6] rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#2e7d5e] bg-[#f8fafc]"
                value={tag}
                onChange={(e) => setTag(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#1b3a6b] mb-1.5 uppercase tracking-wide">Priorité</label>
              <select
                className="w-full border border-[#d1d9e6] rounded-lg px-3 py-2.5 text-sm outline-none focus:border-[#2e7d5e] bg-[#f8fafc]"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                {PRIORITY_OPTS.map((o) => <option key={o.v} value={o.v}>{o.l}</option>)}
              </select>
            </div>
          </div>

           
          <div>
            <label className="block text-xs font-bold text-[#1b3a6b] mb-1.5 uppercase tracking-wide">
            <ChatBubbleLeftEllipsisIcon className="w-4 h-4 inline mr-1" /> Notes
            </label>
            <textarea
              className="w-full border border-[#d1d9e6] rounded-lg px-3 py-2.5 text-sm text-[#1e2d40] outline-none focus:border-[#2e7d5e] bg-[#f8fafc] resize-y min-h-[120px]"
              placeholder="Ajouter des notes, détails, liens…"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

           
          <div className="text-[11px] text-[#aab5c4]">
            Créé le {new Date(task.created_at).toLocaleDateString("fr-FR")}
          </div>
        </div>

        <div className="flex items-center justify-between px-6 pb-6 pt-2 border-t border-[#edf0f7]">
          <button
            onClick={del}
            disabled={deleting}
            className="px-4 py-2 rounded-lg border border-red-200 text-red-600 text-sm font-semibold hover:bg-red-50 transition-colors disabled:opacity-40 flex items-center gap-1.5"
          >
            <TrashIcon className="w-4 h-4" />
            {deleting ? "Suppression…" : "Supprimer"}
          </button>
          <div className="flex gap-2">
            <button onClick={onClose} className="px-4 py-2 rounded-lg border border-[#d1d9e6] text-sm text-[#4a5568] hover:border-[#aab5c4] transition-colors">
              Annuler
            </button>
            <button
              onClick={save}
              disabled={!dirty || saving || !title.trim()}
              className="px-5 py-2 rounded-lg bg-gradient-to-br from-[#2e7d5e] to-[#39a374] text-white text-sm font-bold disabled:opacity-40 disabled:cursor-not-allowed hover:-translate-y-0.5 hover:shadow-lg transition-all inline-flex items-center gap-2"
            >
              {saving && <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
              Enregistrer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

 
export default function KanbanBoard({ student }) {
  const location = useLocation();
  const { app } = location.state || {};
  const token = student?.token;
  const demandeId = app?.id;

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [adding, setAdding] = useState(null);
  const [newTitle, setNewTitle] = useState("");
  const [newPrio, setNewPrio] = useState("medium");
  const [newTag, setNewTag] = useState("Tâche");
  const [selected, setSelected] = useState(null);
  const reorderTimer = useRef(null);

  useEffect(() => {
    if (!demandeId) return;
    kanbanService.list(token, demandeId)
      .then(setTasks)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [demandeId]);

  const onDragEnd = ({ source, destination }) => {
    if (!destination) return;
    if (source.droppableId === destination.droppableId && source.index === destination.index) return;

    setTasks((prev) => {
      const all = [...prev];
      const srcItems = all.filter((t) => t.column === source.droppableId);
      let [moved] = srcItems.splice(source.index, 1);
      moved = { ...moved, column: destination.droppableId };

      const destItems = all
        .filter((t) => t.column === destination.droppableId && t.id !== moved.id);
      destItems.splice(destination.index, 0, moved);

      const srcFinal = all.filter(
        (t) => t.column === source.droppableId && t.id !== moved.id
      );
      const rest = all.filter(
        (t) => t.column !== source.droppableId && t.column !== destination.droppableId
      );
      const newTasks = [...rest, ...srcFinal, ...destItems];

 
      clearTimeout(reorderTimer.current);
      reorderTimer.current = setTimeout(() => {
        const items = newTasks.map((t) => ({
          id: t.id,
          column: t.column,
          order: newTasks.filter((x) => x.column === t.column).indexOf(t),
        }));
        kanbanService.reorder(token, demandeId, items).catch(console.error);
      }, 800);

      return newTasks;
    });
  };

  const addTask = async (colId) => {
    if (!newTitle.trim()) return;
    try {
      const created = await kanbanService.create(token, demandeId, {
        title: newTitle.trim(), column: colId, priority: newPrio, tag: newTag,
      });
      setTasks((prev) => [...prev, created]);
      setNewTitle(""); setNewPrio("medium"); setNewTag("Tâche"); setAdding(null);
    } catch (e) { alert(e.message); }
  };

  const handleSaved = (updated) => setTasks((prev) => prev.map((t) => t.id === updated.id ? updated : t));
  const handleDeleted = (id) => setTasks((prev) => prev.filter((t) => t.id !== id));

  if (!app) return <div className="text-center py-20 text-[#7a90aa]">Aucun stage sélectionné.</div>;
  if (loading) return <div className="flex items-center justify-center py-20"><div className="w-8 h-8 border-4 border-[#2e7d5e] border-t-transparent rounded-full animate-spin" /></div>;
  if (error) return <div className="bg-red-50 border border-red-200 rounded-xl px-6 py-10 text-center text-red-700 text-sm">⚠ {error}</div>;

  return (
    <div className="mt-4 p-20">
       
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#dde4ef]">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="text-[14px] font-bold text-[#1b3a6b]">{app.entreprise}</span>
          {app.encadrant_nom && (
           <span className="inline-flex items-center gap-1 text-[11px] text-[#7a90aa] bg-white border border-[#dde4ef] px-2.5 py-0.5 rounded-full">
            <UserIcon className="w-3.5 h-3.5" />
            {app.encadrant_nom}
         </span>
          )}
        </div>
        <div className="text-[11.5px] text-[#7a90aa] bg-white border border-[#dde4ef] px-3 py-1 rounded-full">
          {tasks.length} tâche{tasks.length !== 1 ? "s" : ""}
        </div>
      </div>

       
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {COLUMNS.map((col) => {
            const colTasks = tasks
              .filter((t) => t.column === col.id)
              .sort((a, b) => a.order - b.order);

            return (
              <div key={col.id} className="bg-white border border-[#dde4ef] rounded-xl overflow-hidden flex flex-col">
                <div className="flex items-center justify-between px-3 py-2.5 border-b border-[#dde4ef]">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#1e2d40] uppercase tracking-wide">
                    <span className={`w-2 h-2 rounded-full inline-block ${col.dotClass}`} />
                    {col.label}
                  </div>
                  <span className={`text-[10.5px] font-bold px-2 py-0.5 rounded-full ${col.countClass}`}>
                    {colTasks.length}
                  </span>
                </div>

                <Droppable droppableId={col.id}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className={`flex-1 p-2 flex flex-col gap-2 min-h-[80px] transition-colors ${snapshot.isDraggingOver ? "bg-[#f7fafd]" : ""}`}
                    >
                      {colTasks.map((task, index) => (
                        <Draggable key={task.id} draggableId={String(task.id)} index={index}>
                          {(prov, snap) => (
                            <div
                              ref={prov.innerRef}
                              {...prov.draggableProps}
                              {...prov.dragHandleProps}
                              onClick={() => setSelected(task)}
                              className={`bg-white border border-[#dde4ef] rounded-lg p-2.5 group cursor-pointer
                                ${COL_LEFT_BORDER[task.column] ?? ""}
                                ${col.id === "done" ? "opacity-70" : ""}
                                ${snap.isDragging ? "shadow-md rotate-1" : "hover:border-[#b8c7d9] hover:shadow-sm"}
                                transition-all`}
                            >
                              <p className="text-[12.5px] font-medium text-[#1e2d40] leading-snug mb-1.5">
                                {task.title}
                              </p>
                              {task.notes && (
                                <p className="text-[11px] text-[#7a90aa] leading-snug mb-1.5 line-clamp-2">
                                  📝 {task.notes}
                                </p>
                              )}
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className={`w-1.5 h-1.5 rounded-full inline-block ${PRIORITY_DOT[task.priority]}`} />
                                <span className="text-[10px] font-semibold bg-[#eef1f7] text-[#1b3a6b] px-1.5 py-0.5 rounded">
                                  {task.tag}
                                </span>
                                {col.id === "done" && (
                                  <span className="text-[10px] font-semibold text-[#2e7d5e]"><CheckCircleIcon className="w-4 h-4 text-[#2e7d5e]" /> Fait</span>
                                )}
                              </div>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}

                      {adding === col.id ? (
                        <div className="bg-[#f7fafd] border border-[#dde4ef] rounded-lg p-2 space-y-1.5">
                          <input
                            autoFocus
                            className="w-full text-[12px] border border-[#dde4ef] rounded px-2 py-1.5 bg-white outline-none focus:border-[#2e7d5e]"
                            placeholder="Titre de la tâche…"
                            value={newTitle}
                            onChange={(e) => setNewTitle(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") addTask(col.id);
                              if (e.key === "Escape") { setAdding(null); setNewTitle(""); }
                            }}
                          />
                          <div className="grid grid-cols-2 gap-1">
                            <input
                              className="text-[11px] border border-[#dde4ef] rounded px-2 py-1 bg-white outline-none focus:border-[#2e7d5e]"
                              placeholder="Tag"
                              value={newTag}
                              onChange={(e) => setNewTag(e.target.value)}
                            />
                            <select
                              className="text-[11px] border border-[#dde4ef] rounded px-2 py-1 bg-white outline-none"
                              value={newPrio}
                              onChange={(e) => setNewPrio(e.target.value)}
                            >
                              {PRIORITY_OPTS.map((o) => <option key={o.v} value={o.v}>{o.l}</option>)}
                            </select>
                          </div>
                          <div className="flex gap-1.5">
                            <button onClick={() => addTask(col.id)} className="flex-1 text-[11px] font-semibold bg-[#2e7d5e] text-white rounded px-2 py-1 hover:bg-[#246348] transition-colors">
                              Ajouter
                            </button>
                            <button onClick={() => { setAdding(null); setNewTitle(""); }} className="flex-1 text-[11px] text-[#7a90aa] border border-[#dde4ef] rounded px-2 py-1 hover:bg-[#f0f3f8] transition-colors">
                              Annuler
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          onClick={() => setAdding(col.id)}
                          className="w-full text-[11px] text-[#7a90aa] hover:text-[#2e7d5e] hover:bg-[#f0f3f8] rounded-lg py-1.5 transition-colors text-left px-2"
                        >
                          <PlusIcon className="w-4 h-4" /> Ajouter une tâche
                        </button>
                      )}
                    </div>
                  )}
                </Droppable>
              </div>
            );
          })}
        </div>
      </DragDropContext>

      {selected && (
        <TicketModal
          task={selected}
          token={token}
          demandeId={demandeId}
          onClose={() => setSelected(null)}
          onSaved={handleSaved}
          onDeleted={handleDeleted}
        />
      )}
    </div>
  );
}