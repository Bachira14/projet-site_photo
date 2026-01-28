import { Box, TextField, Stack, Button } from '@mui/material';
import axios from 'axios';
import React from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export default function AjoutPublication() {
  const user = JSON.parse(localStorage.getItem("utilisateurs"));
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (newPublication) => {
      // Assuming your json-server is running on this endpoint
      return axios.post('http://localhost:3000/publications', newPublication);
    },
    onSuccess: () => {
      toast.success('Publication ajoutée avec succès!');
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ['publications'] });
      reset();
    },
    onError: (error) => {
      toast.error(`Une erreur est survenue: ${error.message}`);
    },
  });

  const onSubmit = (data) => {
    if (!user || !user.id || !user.prenom) {
        toast.error("Utilisateur non trouvé. Veuillez vous reconnecter.");
        return;
    }
    const publication = {
      ...data,
      idutilisateurs: user.id,
      datepublication: new Date().toISOString(),
      likepublication: 0,
      auteur: user.prenom,
    };
    mutation.mutate(publication);
  };

  return (
    <Stack width={'60%'} margin={'auto'}>
      <h2>Ajouter une publication</h2>
      <br />
      <Box>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Stack gap={2}>
            <TextField
              id="filled-basic-about"
              type="text"
              label="Parlez-nous de votre journée"
              variant="outlined"
              multiline
              rows={4}
              fullWidth
              {...register("about", {
                required: "Veuillez remplir ce champ",
                minLength: { value: 1, message: "Au moins une lettre svp!" },
              })}
              error={!!errors.about}
              helperText={errors.about?.message}
            />
            <TextField
              id="filled-basic-img"
              type="text"
              label="Saisir l'url de votre image"
              variant="outlined"
              fullWidth
              {...register("imgPublication", {
                required: "Veuillez fournir l'image",
              })}
              error={!!errors.imgPublication}
              helperText={errors.imgPublication?.message}
            />
            <Button variant="contained" type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? 'Publication...' : 'Publiez'}
            </Button>
          </Stack>
        </form>
      </Box>
    </Stack>
  );
}

