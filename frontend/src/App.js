import { Sidebar } from './components/Sidebar';
import { PipelineUI } from './ui';
import styles from './styles/app.module.css';

function App() {
  return (
    <div className={styles.layout}>
      <Sidebar />
      <div className={styles.mainColumn}>
        <PipelineUI />
      </div>
    </div>
  );
}

export default App;
