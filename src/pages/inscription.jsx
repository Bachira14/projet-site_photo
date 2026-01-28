import React from 'react'
import { Stack, Typography ,Box,TextField, Button} from '@mui/material'
import { useForm } from 'react-hook-form'
import { data, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-hot-toast'
import { Navigate } from 'react-router-dom'

export default function Inscription() {
  const{handleSubmit,register,formState:{errors}}=useForm()
  const navigate=useNavigate()
  const onSubmit=(data)=>{
    if(data.motDePasse !== data.confirmMotPasse){
     
     //  toast.error("Les mots de passe ne correspondent pas")
     alert("Les mots de passe ne correspondent pas")
    }else{
      axios.get(`http://localhost:3000/utilisateurs?emailUser=${data.emailUser}`)
      .then((res)=>{
       if (res.data.length>0){
        alert('Ce compte existe déja')
       }else{
      axios.post('http://localhost:3000/utilisateurs',data).then((res)=>{
        console.log(res)
       // toast.success("Inscription reussie")
       alert("Inscription reussie")
       navigate('/connexion')
       
       
      }).catch((err)=>{
        console.log(err)
        alert("Il y'a une erreur ")
      })  
       }
      }
    )
      
     
    }
  }

  
  return (
    <Stack alignItems={'center'} justifyContent={'center'}
    width={'100%' } height={'600px'}   >
      <Box   sx={{ backgroundColor:'beige', padding:2,width:"400px",borderRadius:"10px" }}>

      <Typography variant='h5'  sx={{position:'relative', left:'122px'} }>
        Inscription
      </Typography>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Stack direction={'column'} gap={2}>

        <TextField id='filled-basic'   label='Veuillez entrez votre prenom' 
        variant='outlined'  type='text' fullWidth {...register ("prenom",{required:"Veuillez saisir votre prenom", minLength:{value:2,message:"veuillez saisir un nom de plus d'une lettre"} })} />

        
        <TextField id='filled-basic'   label='Veuillez entrez votre adresse mail' 
        variant='outlined' type='email' fullWidth {...register ("emailUser",{required:"Veuillez saisir votre adresse mail" ,pattern:'/^[^\s@]+@[^\s@]+\.[^\s@]+$/'} )} />
        
         <TextField id='filled-basic'  label='Veuillez entrez votre mot de passe' 
        variant='outlined' fullWidth type='password' {...register ("motDePasse",{required:"Veuillez saisir votre mot de passe" , minLength:{value:3,message:"Veuillez saisir un mot de passe de plus de 3 valeurs"}})} />

         <TextField id='filled-basic' label='Veuillez confirmez le mot de passe' 
        variant='outlined' fullWidth type='password' {...register ("confirmMotPasse",{required:"Veuillez confirmer votre mot de passe", minLength:{value:3,message:"Veuillez saisir un mot de passe de plus de 4 valeurs"}})} />
        <Button variant='contained'  type='submit' >Inscription</Button>
        </Stack>
      </form>
      </Box>
    </Stack>

  )
}
