import React from 'react'
import Accounts from "./components/Accounts.jsx"
import Navbar from './components/Navbar.jsx'
import Info from './components/Info'
import Stats from './components/Stats.jsx'
import TransactionTable from './components/TransactionTable.jsx'


const App = () => {
  const theme = "light"
  return (
    <main className={theme}>
      <div className='w-full px-6 md:px-20 dark:bg-slate-900'>

        <Navbar/>

        <div className='px-0 md:px-5 2xl:px20'>

          <Info/>
          <Stats/>

          <div className='w-full flex flex-col-reverse md:flex-row items-center gap-10'>
            <Chart/>
            <DoughnutChart/>
          </div>

          <div className='flex flex-col-reverse md:flex-row gap-0 md:gap-10 2xl:gap-20'>
            <TransactionTable/>
            <Accounts/>
          </div>

        </div>
      </div>
    </main>
  )
}

export default App
