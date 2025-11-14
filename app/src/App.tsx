import { useState } from 'react';
import RetroDialog from '@orsi/retro-dialog';

function App() {
  const [open, setOpen] = useState(false);
  const onClickOpen = () => {
    setOpen((value) => !value);
  };
  const onClose = () => {
    setOpen(false);
  };
  return (
    <>
      <button onClick={onClickOpen}>{open ? 'close' : ' open'}</button>
      <RetroDialog open={open} onClosed={onClose}>
        See your face upon the clean water. How dirty! Come! Wash your face!
      </RetroDialog>
    </>
  );
}

export default App;
