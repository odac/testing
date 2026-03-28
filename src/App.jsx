import { MantineProvider, Container } from '@mantine/core';
import { Header } from './components/Header';
import { TotoGenerator } from './components/TotoGenerator';
import './App.css';

function App() {
  return (
    <MantineProvider withGlobalStyles withNormalizeCSS>
      <Container size="sm" style={{ marginTop: '2rem' }}>
        <Header />
        <TotoGenerator />
      </Container>
    </MantineProvider>
  );
}

export default App;
