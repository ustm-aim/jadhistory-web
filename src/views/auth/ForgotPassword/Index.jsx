import React, { useState } from 'react';
import VerifyEmail from './VerifyEmail';
import VerifyCode from './VerifyCode';
import ResetPassword from './ResetPassword';

const Index = () => {
  // State to control which modal is open
  const [modal1Open, setModal1Open] = useState(true);  // Start with Modal 1
  const [modal2Open, setModal2Open] = useState(false);
  const [modal3Open, setModal3Open] = useState(false);

  // Close all modals
  const closeAllModals = () => {
    setModal1Open(false);
    setModal2Open(false);
    setModal3Open(false);
  };

  // Handlers for each modal
  const openModal1 = () => setModal1Open(true);
  const openModal2 = () => setModal2Open(true);
  const openModal3 = () => setModal3Open(true);

  const handleCloseModal1 = () => setModal1Open(false);
  const handleCloseModal2 = () => setModal2Open(false);
  const handleCloseModal3 = () => setModal3Open(false);

  return (
    <div>
      {/* Modal 1 */}
      <VerifyEmail 
        show={modal1Open} 
        handleClose={handleCloseModal1} 
        openNextModal={() => { 
          handleCloseModal1(); 
          openModal2(); 
        }} 
      />

      {/* Modal 2 */}
      <VerifyCode 
        show={modal2Open} 
        handleClose={handleCloseModal2} 
        openNextModal={() => { 
          handleCloseModal2(); 
          openModal3(); 
        }} 
      />

      {/* Modal 3 */}
      <ResetPassword 
        show={modal3Open} 
        handleClose={closeAllModals} 
      />
    </div>
  );
};

export default Index;