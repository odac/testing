import { Title, Text } from '@mantine/core';

export function Header() {
  return (
    <>
      <Title order={1} align="center">
        Singapore Pools Toto Generator
      </Title>
      <Text align="center" mt="sm">
        Generate your lucky Toto numbers for the next draw.
      </Text>
    </>
  );
}