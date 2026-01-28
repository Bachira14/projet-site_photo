import React, { useEffect } from 'react'
import { Stack, Typography ,Box,TextField, Button} from '@mui/material'
import { useForm } from 'react-hook-form'
import { data, Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-hot-toast'
import { Navigate } from 'react-router-dom'

export default function connexion() {
  const{handleSubmit,register,formState:{errors}}=useForm()
  const navigate=useNavigate()
 useEffect(()=>{
    if (localStorage.getItem("utilisateurs")) {
      navigate('/')
    }
 })
 
  const onSubmit=(data)=>{
    
    axios.get(`http://localhost:3000/utilisateurs?emaiUser=${data.emailUser}&motDePasse=${data.motDePasse}`)
    .then(res=>{
      if(res.data.length>0){
        localStorage.setItem("utilisateurs",JSON.stringify(res.data[0]))
        navigate('/')
        alert('Connexion reussie')
      }else{
        alert('Les identifiants sont incorrects ')
      }
    }

    )  
     
    }
    
    
    return (
    
    <Stack alignItems={'center'} justifyContent={'center'}
    width={'100%'} height={'100vh'}  >
      <Box   sx={{ backgroundColor:'beige', padding:2,width:"400px ", borderRadius:"10px"}}>
      
      <Typography variant='h5'  sx={{position:'relative', left:'122px'} }>
        Connexion
      </Typography>
      
    
      <form onSubmit={handleSubmit(onSubmit)}>
        <Stack direction={'column'} gap={2}>

        
        <TextField id='filled-basic'   label='Veuillez entrez votre adresse mail' 
        variant='outlined' type='email' fullWidth {...register ("emailUser",{required:"Veuillez saisir votre adresse mail" ,pattern:'/^[^\s@]+@[^\s@]+\.[^\s@]+$/'} )} />
        
         <TextField id='filled-basic'  label='Veuillez entrez votre mot de passe' 
        variant='outlined' fullWidth type='password' {...register ("motDePasse",{required:"Veuillez saisir votre mot de passe" , minLength:{value:3,message:"Veuillez saisir un mot de passe de plus de 3 valeurs"}})} />

      
        <Button variant='contained'  type='submit' >Se Connecter</Button>
        <Typography >Vous n'avez pas encore de compte ?{" "} <Link to='/inscription'>Creer </Link></Typography>
        </Stack>
      </form>
      </Box>
    </Stack>

      )


  }