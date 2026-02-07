import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: "/student-task-manager/",
  plugins: [react()],
})
