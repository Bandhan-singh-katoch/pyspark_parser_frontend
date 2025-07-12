import React, { useState } from 'react';
import {
  MdZoomIn,
  MdZoomOut,
  MdFitScreen,
  MdRestartAlt,
  MdStorage,
  MdFileDownload,
  MdAdd,
  MdDataObject,
} from 'react-icons/md';
import { useReactFlow } from 'reactflow';
import AddModal from './AddModal';

const CustomToolbar = ({
  variables,
  setSelectedNode,
  setShowPanel,
  setNodes,
  setEdges,
}) => {
  const { zoomIn, zoomOut, fitView } = useReactFlow();
  const [isModalOpen, setModalOpen] = useState(false);
  const [codeInput, setCodeInput] = useState('');
  const [jsonFile, setJsonFile] = useState(null);

  const handleShowVariables = () => {
    if (variables?.data?.metadata?.length > 0) {
      setSelectedNode(variables);
      setShowPanel(true);
    } else {
      alert('No variable node found!');
    }
  };

  const handleModalSubmit = () => {
    if (codeInput) {
      // console.log('Submitted code:\n', codeInput);
      try {
        const parsed = JSON.parse(codeInput);
        if (typeof parsed === 'object' && parsed !== null) {
          // console.log('json---------', parsed);
          setNodes(parsed?.nodes || []);
          setEdges(parsed?.edges || []);
          console.log('parsed---------------', parsed);
          localStorage.setItem('graph_data', JSON.stringify(parsed));
        }
      } catch (e) {
        // may be pyspark code and send to backend
        console.log('error----------', e);
      }
    }
    // if (jsonFile) {
    //   const reader = new FileReader();
    //   reader.onload = (e) => {
    //     const data = JSON.parse(e.target.result);
    //     console.log('Uploaded JSON:', data);
    //     // do something with it
    //   };
    //   reader.readAsText(jsonFile);
    // }
    setModalOpen(false);
    setCodeInput('');
    setJsonFile(null);
  };

  const downloadGraphJson = () => {
    const graphData = localStorage.getItem('graph_data');
    if (!graphData) {
      alert('No graph data found in localStorage!');
      return;
    }

    const blob = new Blob([graphData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'graph_data.json';
    a.click();

    URL.revokeObjectURL(url); // Clean up the object URL
  };

  return (
    <>
      <div
        style={{
          position: 'absolute',
          top: 8,
          left: 8,
          zIndex: 1000,
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
          background: '#1e1e1e',
          padding: '6px',
          borderRadius: '8px',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.4)',
          border: '1px solid #444',
        }}
      >
        {/* <ToolbarButton
        onClick={toggleSidebar}
        icon={<MdMenu size={18} />}
        title="Toggle Sidebar"
      /> */}
        <ToolbarButton
          onClick={() => setModalOpen(true)}
          title="Add Node / Upload"
          icon={<MdAdd size={18} />}
        />
        <ToolbarButton
          onClick={zoomIn}
          icon={<MdZoomIn size={18} />}
          title="Zoom In"
        />
        <ToolbarButton
          onClick={zoomOut}
          icon={<MdZoomOut size={18} />}
          title="Zoom Out"
        />
        <ToolbarButton
          onClick={fitView}
          icon={<MdFitScreen size={18} />}
          title="Fit View"
        />
        <ToolbarButton
          onClick={() => window.location.reload()}
          icon={<MdRestartAlt size={18} />}
          title="Reset View"
        />
        <ToolbarButton
          onClick={handleShowVariables}
          icon={<MdDataObject size={18} />}
          title="Show Variables"
        />

        <ToolbarButton
          onClick={downloadGraphJson}
          icon={<MdFileDownload size={18} />}
          title="Download"
        />
      </div>
      <AddModal
        isOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleModalSubmit}
        title="Add Json / PySpark Logic"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <label>
            {/* Paste PySpark Code: */}
            <textarea
              value={codeInput}
              onChange={(e) => setCodeInput(e.target.value)}
              placeholder="df = df.select('col1', 'col2')"
              style={{
                width: '95%',
                minHeight: '120px',
                maxHeight: '250px',
                fontFamily: 'monospace',
                padding: '10px',
                fontSize: '14px',
                borderRadius: '8px',
                border: '1px solid #ccc',
                backgroundColor: '#f9f9f9',
                resize: 'vertical',
                color: '#333',
                lineHeight: '1.4',
                overflow: 'auto',
                scrollbarColor: '#ccc transparent',
                scrollbarWidth: 'thin',
              }}
            />
          </label>
          {/* <label>
            or Upload JSON:
            <input
              type="file"
              accept=".json"
              onChange={(e) => setJsonFile(e.target.files[0])}
              style={{
                padding: '6px 0',
                fontSize: '14px',
                border: 'none',
                backgroundColor: 'transparent',
              }}
            />
          </label> */}
        </div>
      </AddModal>
    </>
  );
};

const ToolbarButton = ({ icon, onClick, title }) => (
  <button
    onClick={onClick}
    title={title}
    style={{
      background: '#292929',
      color: '#fff',
      border: '1px solid #555',
      borderRadius: '4px',
      padding: '6px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'background 0.2s',
      width: '30px',
      height: '30px',
    }}
    onMouseEnter={(e) => (e.currentTarget.style.background = '#444')}
    onMouseLeave={(e) => (e.currentTarget.style.background = '#292929')}
  >
    {icon}
  </button>
);

export default CustomToolbar;
