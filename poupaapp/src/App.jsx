import logo from './assets/Logo.svg'
import Container from './components/Container'
import Aside from './components/Aside'
import SearchInput from './components/SearchInput'
import Main from './components/Main'
import Typography from './components/Typography'
import Card from './components/Card'
import DailyBudget from './components/DailyBudget'
import SavingsStatus from './components/SavingsStatus'
import Transactions from './components/Transactions'
import styles from './app.module.css'
import Accounts from './components/Accounts'

function App() {
  return (
    <Container>
      <Aside />
      <Main>
        <div className={styles.container}>
          <SearchInput />
          <div>
            <Typography variant="h1">
              Hello, World!
            </Typography>
            <Typography variant="body">
              This is a paragraph.
            </Typography>
          </div>
          <section className={styles.grid}>
            <Card>
              <Card.Header>
                <Typography variant="h2">
                  Orçamento Diário Disponivel
                </Typography>
              </Card.Header>
              <Card.Body>              
                <DailyBudget value={2000}/>              
              </Card.Body>
            </Card>
            <Card>
              <Card.Header>
                <Typography variant="h2">
                  Progresso da Meta Financeira
                </Typography>
              </Card.Header>
              <Card.Body>              
                <SavingsStatus percent={20}/>
              </Card.Body>
            </Card>
            <Card>
              <Card.Header>
                <Typography variant="h2">
                  Movimentação
                </Typography>
              </Card.Header>
              <Card.Body>
                <Transactions />
              </Card.Body>
            </Card>
            <Card>
              <Card.Header>
                <Typography variant="h2">
                  Minhas Contas
                </Typography>
              </Card.Header>
              <Card.Body>
                <Accounts />
              </Card.Body>
            </Card>
          </section>
        </div>
      </Main>
    </Container>
  )
}

export default App
