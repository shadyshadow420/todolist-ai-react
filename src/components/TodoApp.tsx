import { v4 as uuidv4 } from 'uuid';
import { Card, Typography, Progress, Space, Statistic, Row, Col } from 'antd';
import { CheckCircleOutlined, UnorderedListOutlined, ClockCircleOutlined } from '@ant-design/icons';
import type { Todo } from '../types/todo';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { TodoForm } from './TodoForm';
import { TodoList } from './TodoList';

const { Title, Text } = Typography;

export function TodoApp() {
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos', []);

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: uuidv4(),
      text,
      completed: false,
      createdAt: Date.now(),
    };
    setTodos((prev) => [newTodo, ...prev]);
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const completedCount = todos.filter((t) => t.completed).length;
  const totalCount = todos.length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '40px 16px',
      }}
    >
      <div style={{ maxWidth: 640, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <Title level={2} style={{ color: '#fff', marginBottom: 8 }}>
            <UnorderedListOutlined style={{ marginRight: 12 }} />
            Список задач
          </Title>
          <Text style={{ color: 'rgba(255,255,255,0.85)', fontSize: 16 }}>
            Организуйте свои дела эффективно
          </Text>
        </div>

        {/* Main Card */}
        <Card
          style={{
            borderRadius: 16,
            boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
          }}
          styles={{ body: { padding: 24 } }}
        >
          {/* Statistics */}
          {totalCount > 0 && (
            <Row gutter={16} style={{ marginBottom: 24 }}>
              <Col span={8}>
                <Statistic
                  title="Всего"
                  value={totalCount}
                  prefix={<UnorderedListOutlined />}
                  valueStyle={{ fontSize: 20 }}
                />
              </Col>
              <Col span={8}>
                <Statistic
                  title="Выполнено"
                  value={completedCount}
                  prefix={<CheckCircleOutlined />}
                  valueStyle={{ fontSize: 20, color: '#52c41a' }}
                />
              </Col>
              <Col span={8}>
                <Statistic
                  title="В работе"
                  value={totalCount - completedCount}
                  prefix={<ClockCircleOutlined />}
                  valueStyle={{ fontSize: 20, color: '#1890ff' }}
                />
              </Col>
            </Row>
          )}

          {/* Progress */}
          {totalCount > 0 && (
            <div style={{ marginBottom: 24 }}>
              <Progress
                percent={progressPercent}
                status={progressPercent === 100 ? 'success' : 'active'}
                strokeColor={{
                  '0%': '#667eea',
                  '100%': '#764ba2',
                }}
              />
            </div>
          )}

          {/* Form */}
          <TodoForm onAdd={addTodo} />

          {/* List */}
          <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
        </Card>

        {/* Footer */}
        <div style={{ textAlign: 'center', marginTop: 24 }}>
          <Text style={{ color: 'rgba(255,255,255,0.7)' }}>
            Данные сохраняются в браузере автоматически
          </Text>
        </div>
      </div>
    </div>
  );
}
