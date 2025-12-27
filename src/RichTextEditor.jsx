import { useRef } from 'react';
import './RichTextEditor.css';

export default function RichTextEditor({ value, onChange, rows = 4 }) {
  const editorRef = useRef(null);

  const execCommand = (command) => {
    document.execCommand(command, false, null);
    editorRef.current?.focus();
  };

  const handleInput = () => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  return (
    <div className="rich-editor">
      <div className="rich-toolbar">
        <button type="button" onClick={() => execCommand('bold')} title="Bold">
          <b>B</b>
        </button>
        <button type="button" onClick={() => execCommand('italic')} title="Italic">
          <i>I</i>
        </button>
        <button type="button" onClick={() => execCommand('underline')} title="Underline">
          <u>U</u>
        </button>
      </div>
      <div
        ref={editorRef}
        className="rich-content"
        contentEditable
        onInput={handleInput}
        dangerouslySetInnerHTML={{ __html: value }}
        style={{ minHeight: `${rows * 24}px` }}
      />
    </div>
  );
}
