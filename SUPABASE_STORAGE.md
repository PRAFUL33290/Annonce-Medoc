# Configuration Supabase Storage pour les avatars

## Étapes à suivre dans le dashboard Supabase

1. Va sur [app.supabase.com](https://app.supabase.com) → ton projet
2. Dans le menu gauche : **Storage**
3. Clique sur **"New bucket"**
4. Configure comme suit :
   - **Name** : `profiles`
   - **Public bucket** : ✅ Coché (pour que les avatars soient accessibles publiquement)
   - Clique sur **Create bucket**

5. **Sécurité (optionnel mais recommandé)** :
   - Clique sur ton bucket `profiles`
   - Va dans l'onglet **Policies**
   - Ajoute ces politiques :

### Politique 1 : Autoriser les uploads authentifiés
```sql
CREATE POLICY "Users can upload their own avatar"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'profiles' AND
  (storage.foldername(name))[1] = 'avatars'
);
```

### Politique 2 : Lecture publique des avatars
```sql
CREATE POLICY "Public read access to avatars"
ON storage.objects
FOR SELECT
TO public
USING (bucket_id = 'profiles');
```

---

## C'est tout !

Une fois le bucket `profiles` créé, l'upload d'avatar fonctionnera directement dans le dashboard.

Le code utilise :
- `supabase.storage.from("profiles").upload()` pour uploader
- `supabase.storage.from("profiles").getPublicUrl()` pour récupérer l'URL
- `supabase.auth.updateUser({ data: { avatar_url: ... } })` pour sauvegarder l'URL dans les metadata utilisateur
