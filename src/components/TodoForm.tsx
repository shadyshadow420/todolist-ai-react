import { useState } from 'react';
import { Input, Button, Space } from 'antd';
import { PlusOutlined } from '@ant-design/icons';

interface TodoFormProps {
  onAdd: (text: string) => void;
}

export function TodoForm({ onAdd }: TodoFormProps) {
  const [text, setText] = useState('');

  const handleSubmit = () => {
    const trimmed = text.trim();
    if (trimmed) {
      onAdd(trimmed);
      setText('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  return (
    <Space.Compact style={{ width: '100%', marginBottom: 24 }}>
      <Input
        size="large"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="Что нужно сделать?"
        allowClear
        style={{ flex: 1 }}
      />
      <Button
        type="primary"
        size="large"
        icon={<PlusOutlined />}
        onClick={handleSubmit}
        disabled={!text.trim()}
      >
        Добавить
      </Button>
    </Space.Compact>
  );
}
