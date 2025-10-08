import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({
plugins: [react()],
base: '/', // या './' relative के लिए
build: {
outDir: 'dist'
}
})