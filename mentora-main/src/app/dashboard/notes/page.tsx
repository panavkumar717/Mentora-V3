'use client';
import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, Code2, Compass, Bot, Check, ChevronDown, Calendar, Bell, Menu, Search, X, Home, Users, HelpCircle, FileText, Settings, Trophy, Activity, CalendarDays, FolderKanban, Upload, SlidersHorizontal, Sparkles, Map, Target, Briefcase, Plus, Play, Pause, RotateCcw, Send, PlayCircle, Lock, LogOut, FileCode2, Edit3, MessageSquare, ArrowUpRight, Brain, Clock, ChevronRight, Hash, Eye, Heart
, Filter, Globe, Zap, Layers, Mic, ArrowRight, Sun, Maximize2, FolderPlus, Folder, Star, MoreVertical, ChevronLeft, Database, Bookmark, Trash2, Download
} from 'lucide-react';
import { getFolders, getFiles, addFolder, addFile, deleteFolder, deleteFile, DBFolder, DBFile, getFile } from '../../../utils/indexedDB';

function formatBytes(bytes: number, decimals = 2) {
  if (!+bytes) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
}

const getTypeColor = (type: string) => {
  if (['PDF'].includes(type)) return 'bg-rose-500';
  if (['DOC', 'DOCX'].includes(type)) return 'bg-blue-500';
  if (['PPT', 'PPTX'].includes(type)) return 'bg-orange-500';
  if (['TXT', 'MD'].includes(type)) return 'bg-gray-400';
  if (['JPG', 'PNG', 'JPEG', 'GIF'].includes(type)) return 'bg-emerald-500';
  return 'bg-navy-500';
};

export default function Page() {
  const [notesFilterTab, setNotesFilterTab] = useState('My Files');
  const [notesSearchQuery, setNotesSearchQuery] = useState('');
  
  // Data state
  const [folders, setFolders] = useState<DBFolder[]>([]);
  const [files, setFiles] = useState<Omit<DBFile, 'data' | 'textContent'>[]>([]);
  const [loading, setLoading] = useState(true);

  // AI state
  const [aiNotesPrompt, setAiNotesPrompt] = useState('');
  const [selectedFileForAi, setSelectedFileForAi] = useState<string | null>(null);
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    async function loadData() {
      try {
        const flds = await getFolders();
        const fls = await getFiles();
        setFolders(flds);
        setFiles(fls);
      } catch (err) {
        console.error("Failed to load IDB", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const filteredFiles = files.filter(f => f.name.toLowerCase().includes(notesSearchQuery.toLowerCase()));

  const handleNewFolder = async () => {
    const name = prompt("Enter folder name:");
    if (!name?.trim()) return;
    const newFolder: DBFolder = { 
      id: Date.now().toString() + Math.random().toString(36).substring(2), 
      name: name.trim(), 
      createdAt: Date.now() 
    };
    await addFolder(newFolder);
    setFolders([...folders, newFolder]);
  };

  const handleDeleteFolder = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm("Delete this folder?")) return;
    await deleteFolder(id);
    setFolders(folders.filter(f => f.id !== id));
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    
    // Convert FileList to Array to allow multiple uploads if needed in future
    // Currently handling only the first selected file
    const file = e.target.files[0];
    const buffer = await file.arrayBuffer();
    const extension = file.name.split('.').pop()?.toUpperCase() || 'UNKNOWN';
    
    const newFile: DBFile = {
      id: Date.now().toString() + Math.random().toString(36).substring(2),
      name: file.name,
      type: extension,
      size: file.size,
      uploadDate: Date.now(),
      folderId: null, 
      data: buffer
    };
    
    await addFile(newFile);
    
    const { data, textContent, ...metadata } = newFile;
    setFiles([metadata, ...files]);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleViewFile = async (id: string, name: string, type: string) => {
    const file = await getFile(id);
    if (!file) {
      alert("File not found in storage");
      return;
    }
    
    const blob = new Blob([file.data]);
    const url = URL.createObjectURL(blob);
    
    if (['PDF', 'JPG', 'PNG', 'JPEG', 'GIF', 'TXT'].includes(type)) {
      window.open(url, '_blank');
    } else {
      // Force download for unsupported preview types
      const a = document.createElement('a');
      a.href = url;
      a.download = name;
      a.click();
    }
  };

  const handleDeleteFile = async (id: string) => {
    if (!confirm("Delete this file?")) return;
    await deleteFile(id);
    setFiles(files.filter(f => f.id !== id));
    if (selectedFileForAi === id) {
      setSelectedFileForAi(null);
      setAiResponse(null);
    }
  };

  const handleAiAsk = async () => {
    if (!aiNotesPrompt.trim()) return;
    if (!selectedFileForAi) {
      alert("Please select a document first.");
      return;
    }
    
    setIsAiLoading(true);
    setAiResponse(null);
    
    try {
      const file = await getFile(selectedFileForAi);
      if (!file) { 
        alert("File not found"); 
        setIsAiLoading(false);
        return; 
      }
      
      const base64Data = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve((reader.result as string).split(',')[1]);
        reader.readAsDataURL(new Blob([file.data]));
      });
      
      let mimeType = 'application/pdf';
      if (['TXT', 'MD'].includes(file.type)) mimeType = 'text/plain';
      else if (['PNG'].includes(file.type)) mimeType = 'image/png';
      else if (['JPG', 'JPEG'].includes(file.type)) mimeType = 'image/jpeg';
      
      const res = await fetch('/api/document-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: aiNotesPrompt,
          base64Data,
          mimeType
        })
      });
      
      const data = await res.json();
      if (data.error) setAiResponse("Error: " + data.error);
      else setAiResponse(data.data);
    } catch (e) {
      console.error(e);
      setAiResponse("Error generating response.");
    } finally {
      setIsAiLoading(false);
    }
  };

  const storageUsed = files.reduce((acc, f) => acc + f.size, 0);
  const storageTotal = 10 * 1024 * 1024 * 1024; // 10 GB
  const storagePct = (storageUsed / storageTotal) * 100;

  return (
          <main className="p-6 sm:p-8 max-w-[1550px] mx-auto w-full space-y-7 pb-20">
            {/* HERO HEADER */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-900 flex items-center gap-2">
                  Notes & Docs 📁
                </h1>
                <p className="text-navy-600 text-sm max-w-2xl font-medium">
                  Keep every note, document, and study resource organized, searchable, and always within reach.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3">
                <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept=".pdf,.doc,.docx,.ppt,.pptx,.txt,.md,.jpg,.jpeg,.png,.gif" />
                <button onClick={handleNewFolder} className="px-4 py-2 rounded-xl bg-white border border-amber-200 text-navy-900 font-bold text-xs shadow-2xs hover:bg-cream-100 transition-all flex items-center gap-1.5">
                  <FolderPlus className="w-4 h-4 text-amber-500" />
                  <span>New Folder</span>
                </button>
                <button onClick={handleUploadClick} className="px-5 py-2 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-400 text-navy-950 font-extrabold text-xs shadow-md shadow-amber-500/20 hover:scale-105 transition-all flex items-center gap-1.5">
                  <Upload className="w-4 h-4" />
                  <span>Upload</span>
                </button>
              </div>
            </div>

            {/* Filter Pills Bar */}
            <div className="flex flex-wrap items-center gap-2.5">
              {[
                { id: 'My Files', label: '📁 My Files' },
                { id: 'Shared with Me', label: '👥 Shared with Me' },
                { id: 'Favorites', label: '⭐ Favorites' },
                { id: 'Recent', label: '🕒 Recent' },
                { id: 'Trash', label: '🗑️ Trash' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setNotesFilterTab(tab.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all ${
                    notesFilterTab === tab.id
                      ? 'bg-amber-100/80 border border-amber-300 text-amber-900 shadow-2xs'
                      : 'bg-white border border-amber-200/70 text-navy-700 hover:bg-cream-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* DUAL WORKSPACE GRID (Left 8 Cols Folders & Files | Right 4 Cols AI Document Assistant) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* LEFT 8 COLS WORKSPACE */}
              <div className="lg:col-span-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 bg-white border border-[#EFEBE4] rounded-3xl p-5 shadow-sm">
                  {/* Left Folders List Column (4 Cols) */}
                  <div className="md:col-span-4 space-y-3 border-r border-[#F0F0EE] pr-4 flex flex-col min-h-[400px]">
                    <div className="flex items-center justify-between">
                      <h3 className="font-extrabold text-xs text-navy-900">Folders</h3>
                      <button onClick={handleNewFolder} className="text-[10px] font-bold text-amber-600 hover:underline flex items-center gap-0.5">
                        + New Folder
                      </button>
                    </div>

                    <div className="space-y-1.5 text-xs font-semibold flex-1 overflow-y-auto">
                      {loading ? (
                        <div className="text-center text-[10px] text-navy-400 py-4">Loading folders...</div>
                      ) : folders.length === 0 ? (
                        <div className="text-center text-[10px] text-navy-400 py-4 italic">No folders created yet.</div>
                      ) : (
                        folders.map((folder) => {
                          const fileCount = files.filter(f => f.folderId === folder.id).length;
                          return (
                            <div
                              key={folder.id}
                              className="p-2.5 rounded-xl hover:bg-cream-100 flex items-center justify-between group cursor-pointer transition-colors"
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <Folder className="w-4 h-4 text-amber-500 fill-amber-100 shrink-0" />
                                <div className="min-w-0">
                                  <h4 className="font-bold text-navy-900 text-xs truncate max-w-[120px]">{folder.name}</h4>
                                  <span className="text-[9px] text-navy-400 block font-medium">{fileCount} files</span>
                                </div>
                              </div>
                              <button onClick={(e) => handleDeleteFolder(folder.id, e)} className="text-navy-400 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity">
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          );
                        })
                      )}
                    </div>

                    {/* Storage Indicator */}
                    <div className="pt-3 border-t border-[#F0F0EE] space-y-1 text-[10px] font-bold text-navy-600 shrink-0">
                      <div className="flex justify-between">
                        <span>Storage Used</span>
                        <span>{formatBytes(storageUsed)} / 10 GB</span>
                      </div>
                      <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full bg-amber-500 rounded-full transition-all" style={{ width: `${Math.min(100, Math.max(0, storagePct))}%` }} />
                      </div>
                      <span className="text-[9px] text-navy-400 text-right block font-semibold">{storagePct.toFixed(2)}%</span>
                    </div>
                  </div>

                  {/* Right Files Table (8 Cols) */}
                  <div className="md:col-span-8 space-y-4 flex flex-col">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <h3 className="font-extrabold text-sm text-navy-900">All Files</h3>
                      <div className="flex items-center gap-2">
                        <div className="relative flex-1 sm:w-48">
                          <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-navy-400" />
                          <input
                            type="text"
                            value={notesSearchQuery}
                            onChange={(e) => setNotesSearchQuery(e.target.value)}
                            placeholder="Search files..."
                            className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-cream-100 border border-amber-200 text-navy-900 text-xs focus:outline-none"
                          />
                        </div>
                        <button className="px-3 py-1.5 rounded-xl bg-white border border-amber-200 text-navy-700 font-bold text-xs flex items-center gap-1 shadow-2xs">
                          <Filter className="w-3.5 h-3.5 text-amber-500" />
                          <span>Filter</span>
                        </button>
                      </div>
                    </div>

                    {/* Files List Table */}
                    <div className="overflow-x-auto flex-1">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="border-b border-[#F0F0EE] text-[10px] text-navy-400 uppercase font-extrabold">
                            <th className="pb-2 font-bold">Name</th>
                            <th className="pb-2 font-bold">Type</th>
                            <th className="pb-2 font-bold">Uploaded</th>
                            <th className="pb-2 font-bold">Size</th>
                            <th className="pb-2 text-right font-bold"></th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#F0F0EE] text-navy-900 font-medium">
                          {loading ? (
                             <tr><td colSpan={5} className="py-8 text-center text-navy-400 text-xs italic">Loading files...</td></tr>
                          ) : filteredFiles.length === 0 ? (
                            <tr><td colSpan={5} className="py-8 text-center text-navy-400 text-xs italic">No files found. Upload a file to get started.</td></tr>
                          ) : (
                            filteredFiles.map((file) => (
                              <tr key={file.id} className="hover:bg-[#FAFAFA] transition-colors group cursor-pointer" onClick={() => handleViewFile(file.id, file.name, file.type)}>
                                <td className="py-2.5 pr-2">
                                  <div className="flex items-center gap-2.5">
                                    <div className={`w-7 h-7 rounded-lg ${getTypeColor(file.type)} text-white font-bold text-[9px] flex items-center justify-center shrink-0`}>
                                      {file.type.slice(0,4)}
                                    </div>
                                    <div className="min-w-0">
                                      <h4 className="font-extrabold text-navy-900 text-xs truncate max-w-[200px]">{file.name}</h4>
                                    </div>
                                  </div>
                                </td>
                                <td className="py-2.5 px-2 text-[10px] font-bold text-navy-600">{file.type}</td>
                                <td className="py-2.5 px-2 text-[10px] text-navy-500">{new Date(file.uploadDate).toLocaleDateString()}</td>
                                <td className="py-2.5 px-2 text-[10px] text-navy-500">{formatBytes(file.size)}</td>
                                <td className="py-2.5 pl-2 text-right" onClick={e => e.stopPropagation()}>
                                  <div className="flex items-center justify-end gap-2 text-navy-400 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button onClick={() => handleViewFile(file.id, file.name, file.type)} className="hover:text-amber-500"><Download className="w-3.5 h-3.5" /></button>
                                    <button onClick={() => handleDeleteFile(file.id)} className="hover:text-rose-500"><Trash2 className="w-3.5 h-3.5" /></button>
                                  </div>
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>

                    {/* Table Pagination Footer */}
                    <div className="flex items-center justify-between pt-3 border-t border-[#F0F0EE] text-xs text-navy-500 font-semibold mt-auto">
                      <div className="flex items-center gap-1">
                        <button className="p-1 text-navy-400 hover:text-navy-900"><ChevronLeft className="w-4 h-4" /></button>
                        <button className="w-6 h-6 rounded-lg text-xs font-extrabold flex items-center justify-center bg-amber-500 text-white">1</button>
                        <button className="p-1 text-navy-400 hover:text-navy-900"><ChevronRight className="w-4 h-4" /></button>
                      </div>
                      <span className="text-[10px] text-navy-400 font-bold">Showing {filteredFiles.length} files</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT 4 COLS WORKSPACE PANEL */}
              <div className="lg:col-span-4 space-y-6">
                
                {/* AI Document Assistant (Consolidated Section) */}
                <div className="bg-white border border-[#EFEBE4] rounded-3xl p-5 shadow-sm space-y-4 h-full flex flex-col">
                  <div className="flex items-center justify-between">
                    <h3 className="font-extrabold text-sm text-navy-900 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-amber-500" /> AI Document Assistant
                    </h3>
                  </div>

                  {/* Document Selector */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-navy-500 uppercase block">1. Select a Document</label>
                    <select 
                      value={selectedFileForAi || ''} 
                      onChange={(e) => setSelectedFileForAi(e.target.value)}
                      className="w-full bg-[#FAFAFA] border border-[#F0F0EE] rounded-xl px-3 py-2.5 text-navy-900 text-xs focus:outline-none focus:border-amber-400 font-medium"
                    >
                      <option value="" disabled>-- Choose a file --</option>
                      {files.map(f => (
                        <option key={f.id} value={f.id}>{f.name}</option>
                      ))}
                    </select>
                  </div>

                  {/* Drag & Drop Upload Zone (Fallback) */}
                  {!selectedFileForAi && files.length === 0 && (
                    <div onClick={handleUploadClick} className="cursor-pointer border-2 border-dashed border-amber-200/90 rounded-2xl p-5 text-center space-y-2 bg-[#FAF8F3]/60 flex flex-col items-center justify-center hover:bg-amber-50/50 transition-colors">
                      <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center shadow-xs">
                        <Upload className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-navy-900">Upload a document</p>
                        <p className="text-[9px] text-navy-400 font-medium">Click here to upload files</p>
                      </div>
                    </div>
                  )}

                  {/* Quick Prompts (Replaces Quick Actions) */}
                  <div className="space-y-1.5 pt-2">
                     <label className="text-[10px] font-bold text-navy-500 uppercase block">Suggested Queries</label>
                     <div className="flex flex-wrap gap-1.5">
                       {['Summarize this', 'Extract keywords', 'Create MCQs', 'Find formulas'].map((query, idx) => (
                         <button key={idx} onClick={() => setAiNotesPrompt(query)} className="px-2.5 py-1 rounded-lg bg-cream-50 border border-amber-200/50 text-navy-600 text-[10px] font-semibold hover:bg-amber-100 transition-colors">
                           {query}
                         </button>
                       ))}
                     </div>
                  </div>

                  {/* Ask AI Input Box */}
                  <div className="space-y-1.5 pt-2 flex-1 flex flex-col">
                    <label className="text-[10px] font-bold text-navy-500 uppercase block">2. Ask AI</label>
                    <div className="relative">
                      <input
                        type="text"
                        value={aiNotesPrompt}
                        onChange={(e) => setAiNotesPrompt(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleAiAsk()}
                        placeholder="Ask anything about your notes..."
                        className="w-full pl-3 pr-10 py-2.5 rounded-xl bg-cream-100 border border-amber-200 text-xs text-navy-900 placeholder:text-navy-400 focus:outline-none font-medium"
                      />
                      <button onClick={handleAiAsk} disabled={isAiLoading || !selectedFileForAi || !aiNotesPrompt.trim()} className="absolute right-1.5 top-1.5 p-1.5 rounded-lg bg-amber-500 text-navy-950 font-extrabold hover:bg-amber-400 disabled:opacity-50 transition-colors">
                        {isAiLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <ArrowRight className="w-3.5 h-3.5" />}
                      </button>
                    </div>

                    {/* AI Response Area */}
                    <div className="mt-4 flex-1 min-h-[150px] bg-[#FAFAFA] border border-[#F0F0EE] rounded-2xl p-4 overflow-y-auto">
                       {isAiLoading ? (
                         <div className="flex items-center gap-2 text-amber-500 text-xs font-bold justify-center h-full">
                           <Brain className="w-4 h-4 animate-pulse" /> AI is thinking...
                         </div>
                       ) : aiResponse ? (
                         <div className="text-xs text-navy-700 whitespace-pre-wrap font-medium leading-relaxed">
                           {aiResponse}
                         </div>
                       ) : (
                         <div className="flex flex-col items-center justify-center h-full text-center space-y-2 opacity-50">
                           <Bot className="w-8 h-8 text-navy-400" />
                           <p className="text-[10px] font-semibold text-navy-500 max-w-[200px]">Select a document and ask a question to get AI-powered insights, summaries, and quizzes.</p>
                         </div>
                       )}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </main>
  );
}

// Dummy loader icon component since it wasn't imported from lucide-react in original
function Loader2({ className }: { className?: string }) {
  return (
    <svg className={`animate-spin ${className}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
  );
}
