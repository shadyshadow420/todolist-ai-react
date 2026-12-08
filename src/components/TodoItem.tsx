import { Checkbox, Button, Typography } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';
import type { Todo } from '../types/todo';

const { Text } = Typography;

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px 16px',
        borderRadius: 8,
        marginBottom: 8,
        background: todo.completed ? '#f6ffed' : '#fff',
        border: `1px solid ${todo.completed ? '#b7eb8f' : '#f0f0f0'}`,
        transition: 'all 0.3s ease',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', flex: 1, gap: 12 }}>
        <Checkbox
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <Text
          delete={todo.completed}
          style={{
            fontSize: 15,
            color: todo.completed ? '#8c8c8c' : '#262626',
            transition: 'all 0.3s ease',
          }}
        >
          {todo.text}
        </Text>
      </div>
      <Button
        type="text"
        danger
        icon={<DeleteOutlined />}
        onClick={() => onDelete(todo.id)}
        size="small"
      />
    </div>
  );
}
