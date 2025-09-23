// import { RouterProvider } from 'react-router-dom';
// import router from './router';
// import { AuthProvider } from './contexts/AuthContext';
// import './App.css';

// function App() {
//   return (
//     <AuthProvider>
//       <RouterProvider router={router} />
//     </AuthProvider>
//   );
// }

// export default App;

import { RouterProvider } from 'react-router-dom';
import router from './router';
import './App.css';

function App() {
  return <RouterProvider router={router} />;
}

export default App;