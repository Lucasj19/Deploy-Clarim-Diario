import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { AuthProvider } from '../../contexts/AuthContext'
import Header from './Header'
import { beforeEach, describe, expect } from 'vitest'

function rendelizarHeader() {
    render (
        <MemoryRouter>
            <AuthProvider>
                <Header tema="light" aoAlternarTema={() => {}} />
            </AuthProvider>
        </MemoryRouter>
    )
}

describe('Header', () => {
    beforeEach(() => localStorage.clear())

    it('mostrar o link Entrar quando ninguérm está logado', () => {
        rendelizarHeader()
        expect(screen.getByText('Entrar')).toBeInTheDocument() 
    })

    it('mostra a saudação quando há usuário salvo', () => 
    localStorage.setItem('usuario', JSON.stringify({ nome: 'J.Jonah'})))
})