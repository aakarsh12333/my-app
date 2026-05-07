// App.jsx
import { useContext } from "react";
import "./styles.css";

function AppContent() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div style={{ height="300px",width='300px',margin='15px'}}>
      <h1>Current Theme: {theme}</h1>
      <button  style={{backgroundColor='white'}}>Light</button>
      <button >Dark</button>
      <button >Normal</button>
    </div>
  );
}

export default function App() {
  return (
    
      <Context />
    

  );
}
