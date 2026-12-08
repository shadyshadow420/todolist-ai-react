import { ConfigProvider } from 'antd';
import ruRU from 'antd/locale/ru_RU';
import { TodoApp } from './components/TodoApp';

function App() {
  return (
    <ConfigProvider locale={ruRU}>
      <TodoApp />
    </ConfigProvider>
  );
}

export default App;
