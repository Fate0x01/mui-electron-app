import { Button, Container, CssBaseline, Stack, Typography } from '@mui/material'

function App(): JSX.Element {
  return (
    <>
      <CssBaseline />
      <div className="min-h-screen w-full flex items-center justify-center bg-gray-50">
        <Container maxWidth="sm">
          <Stack spacing={2} className="text-center">
            <Typography variant="h4" component="h1">
              欢迎使用 Electron + React
            </Typography>
            <Typography color="text.secondary">
              本项目采用 MUI + TailwindCSS，当前为占位初始页。
            </Typography>
            <div>
              <Button variant="contained">开始</Button>
            </div>
          </Stack>
        </Container>
      </div>
    </>
  )
}

export default App
