import './App.css'
import { ThemeProvider } from '@/components/Theme/theme-provider'
import { LandingPage } from '@/pages/landing/landing'
import { BrowserRouter, Route, Routes } from 'react-router'
import { CreateRoomPage } from './pages/create-room/create-room'
import { JoinRoomPage } from './pages/join-room/join-room'
import { RoomPage } from './pages/room/room'
import { ErrorBoundary } from 'react-error-boundary'

function App() {
  return (
    <BrowserRouter>
      <ErrorBoundary fallbackRender={({ error }) => <div>Error: {JSON.stringify(error) as any}</div>}>
        <ThemeProvider>
          <Routes>
            <Route path='/' element={<LandingPage />} />
            <Route path='/index.html' element={<LandingPage />} />
            <Route path='/create-room' element={<CreateRoomPage />} />
            <Route path='/join-room' element={<JoinRoomPage />} />
            <Route path='/room/:roomId' element={<RoomPage />} />
          </Routes>
        </ThemeProvider>
      </ErrorBoundary>
    </BrowserRouter>
  )
}

export default App
