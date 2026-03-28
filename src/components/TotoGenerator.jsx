import { useState } from 'react';
import { Button, Group, Text, Title } from '@mantine/core';

function generateTotoNumbers() {
  const numbers = new Set();
  while (numbers.size < 6) {
    numbers.add(Math.floor(Math.random() * 49) + 1);
  }
  return Array.from(numbers).sort((a, b) => a - b);
}

export function TotoGenerator() {
  const [numbers, setNumbers] = useState([]);

  const handleGenerate = () => {
    setNumbers(generateTotoNumbers());
  };

  return (
    <>
        <Button onClick={handleGenerate} size="lg" fullWidth style={{ marginTop: '2rem' }}>
            Generate Numbers
        </Button>
        {numbers.length > 0 && (
        <Group position="center" spacing="xl" style={{ marginTop: '2rem' }}>
          {numbers.map((number) => (
            <Text key={number} size="xl" weight={700}>
              {number}
            </Text>
          ))}
        </Group>
      )}
    </>
  );
}