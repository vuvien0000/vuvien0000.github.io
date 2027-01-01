const WEBHOOK_URL = "https://draw.lovuquyettien.workers.dev/";

  const canvas = document.getElementById('canvas');
  const ctx = canvas.getContext('2d');
  const colorPicker = document.getElementById('colorPicker');
  const brushSize = document.getElementById('brushSize');
  const paletteEl = document.getElementById('palette');
  const undoBtn = document.getElementById('undoBtn');
  const redoBtn = document.getElementById('redoBtn');
  const eraserBtn = document.getElementById('eraserBtn');
  const statusText = document.getElementById('status');
  
  let drawing = false;
  let isEraser = false;
  let currentColor = "#000000";

  // Undo / Redo History Stacks
  let undoStack = [];
  let redoStack = [];
  const MAX_HISTORY = 30;

  // Preset Color Palette
  const presetColors = [
    "#000000", "#7f7f7f", "#ffffff", "#ff0015", "#f76300",
    "#ffd000", "#00af9b", "#3aa6ff", "#aa43ff", "#ff619e", "#8d4200"
  ];

  // Build Swatches
  presetColors.forEach((hex, idx) => {
    const swatch = document.createElement('div');
    swatch.className = 'swatch' + (idx === 0 ? ' active' : '');
    swatch.style.backgroundColor = hex;
    swatch.title = hex;
    swatch.addEventListener('click', () => {
      isEraser = false;
      eraserBtn.classList.remove('active-tool');
      currentColor = hex;
      colorPicker.value = hex;
      document.querySelectorAll('.swatch').forEach(s => s.classList.remove('active'));
      swatch.classList.add('active');
    });
    paletteEl.appendChild(swatch);
  });

  // Fill canvas with solid white background
  function fillWhiteBackground() {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  fillWhiteBackground();

  // Save current state before making a change
  function saveState() {
    if (undoStack.length >= MAX_HISTORY) undoStack.shift();
    undoStack.push(canvas.toDataURL());
    redoStack = []; // Clear redo history on new action
    updateHistoryButtons();
  }

  function updateHistoryButtons() {
    undoBtn.disabled = undoStack.length === 0;
    redoBtn.disabled = redoStack.length === 0;
  }

  function restoreState(dataUrl) {
    const img = new Image();
    img.src = dataUrl;
    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
    };
  }

  function undo() {
    if (undoStack.length === 0) return;
    redoStack.push(canvas.toDataURL());
    const prev = undoStack.pop();
    restoreState(prev);
    updateHistoryButtons();
  }

  function redo() {
    if (redoStack.length === 0) return;
    undoStack.push(canvas.toDataURL());
    const next = redoStack.pop();
    restoreState(next);
    updateHistoryButtons();
  }

  // Drawing functions
  function startDraw(e) {
    saveState();
    drawing = true;
    draw(e);
  }

  function endDraw() {
    if (!drawing) return;
    drawing = false;
    ctx.beginPath();
  }

  function draw(e) {
    if (!drawing) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;

    ctx.lineWidth = brushSize.value;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = isEraser ? '#ffffff' : currentColor;

    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
  }

  canvas.addEventListener('pointerdown', startDraw);
  canvas.addEventListener('pointerup', endDraw);
  canvas.addEventListener('pointerout', endDraw);
  canvas.addEventListener('pointermove', draw);

  // Tool Listeners
  colorPicker.addEventListener('input', (e) => {
    isEraser = false;
    eraserBtn.classList.remove('active-tool');
    currentColor = e.target.value;
    document.querySelectorAll('.swatch').forEach(s => s.classList.remove('active'));
  });

  eraserBtn.addEventListener('click', () => {
    isEraser = !isEraser;
    eraserBtn.classList.toggle('active-tool', isEraser);
  });

  undoBtn.addEventListener('click', undo);
  redoBtn.addEventListener('click', redo);

  // Keyboard shortcuts (Ctrl+Z / Ctrl+Y / Cmd+Shift+Z)
  window.addEventListener('keydown', (e) => {
    if (document.activeElement.tagName === 'INPUT') return;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
      e.preventDefault();
      e.shiftKey ? redo() : undo();
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
      e.preventDefault();
      redo();
    }
  });

  document.getElementById('clearBtn').addEventListener('click', () => {
    saveState();
    fillWhiteBackground();
    statusText.textContent = "";
  });

  // Send Image to Discord Webhook
  document.getElementById('sendBtn').addEventListener('click', () => {
    const sendBtn = document.getElementById('sendBtn');
    sendBtn.disabled = true;
    statusText.textContent = "Sending, please wait..:3c";

    canvas.toBlob((blob) => {
      const formData = new FormData();
      const note = document.getElementById('senderNote').value.trim();
      
      formData.append('file', blob, 'doodle.png');
      if (note) {
        formData.append('payload_json', JSON.stringify({ content: `**Note:** ${note}` }));
      }

      fetch(WEBHOOK_URL, {
        method: 'POST',
        body: formData
      })
      .then(response => {
        if (response.ok) {
          statusText.textContent = "Drawing sent :D";
          fillWhiteBackground();
          undoStack = [];
          redoStack = [];
          updateHistoryButtons();
          document.getElementById('senderNote').value = "";
        } else {
          statusText.textContent = "Sending failed :(";
        }
      })
      .catch(() => {
        statusText.textContent = "Network error";
      })
      .finally(() => {
        sendBtn.disabled = false;
      });
    }, 'image/png');
  });