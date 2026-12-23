# قواعد الحماية (Firestore > Rules)
غيّر الإيميل ثم اضغط Publish:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /posts/{id} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.token.email == 'AUTHOR@EMAIL.COM';
    }
  }
}
```
