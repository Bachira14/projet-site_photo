import React from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from './components/navbar.jsx'
import CartePub from './components/Panier.jsx'
import AjoutPublication from './components/ajoutPublication.jsx'
import { Avatar, Box, Stack, Typography } from '@mui/material'
import axios from 'axios'
import { useQuery } from '@tanstack/react-query'

export default function Dashboard() {
  const navigate = useNavigate()

  // Redirection si pas connecté
  React.useEffect(() => {
    if (!localStorage.getItem("utilisateurs")) {
      navigate('/connexion')
    }
  }, [])

  // === Récupération des publications via React Query ===
  const { data: publication, isLoading, error } = useQuery({
    queryKey: ['publications'],
    queryFn: () =>
      axios.get('http://localhost:3000/publications').then((res) => res.data),
  })

  if (isLoading) return <div>Loading...</div>

  // Tri par date (note : dans ta db, c'est `datepublication`)
  const pubTrier = [...publication].sort((a, b) => {
    return new Date(b.datepublication) - new Date(a.datepublication)
  })

  return (
    <Box bgcolor={'#ffeeff'}>
      <Navbar />
      <AjoutPublication />

      <Box width={'60%'} margin={'auto'} marginTop={2}>
        {pubTrier.map((publication) => (
        <CartePub publication={publication}/>
        ))}
      </Box>
    </Box>
  )
}
