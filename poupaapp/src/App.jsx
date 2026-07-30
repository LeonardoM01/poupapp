import logo from './assets/Logo.svg'
import Container from './components/Container'
import Aside from './components/Aside'
import SearchInput from './components/SearchInput'
import Main from './components/Main'
import Typography from './components/Typography'
import Card from './components/Card'

function App() {
  return (
    <Container>
      <Aside />
      <Main>
        <SearchInput />
        <div>
          <Typography variant="h1">
            Hello, World!
          </Typography>
          <Typography variant="body">
            This is a paragraph.
          </Typography>
        </div>
        <section>
          <Card>
            <Card.Header>
              <Typography variant="h2">
                Orçamento Diário Disponivel
              </Typography>
            </Card.Header>
            <Card.Body>
              <Typography variant="body">
                R$ 2000,00
              </Typography>
            </Card.Body>
          </Card>
        </section>
      </Main>
    </Container>
  )
}

export default App
