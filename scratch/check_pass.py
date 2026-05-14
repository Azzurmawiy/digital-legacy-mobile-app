from apps.authentication.models import User
from django.contrib.auth.hashers import check_password

u = User.objects.get(email='awwalusman427@gmail.com')
passwords = ['AdminPass123!', 'SecurePassword123!', 'TestPass123!']
for p in passwords:
    if check_password(p, u.password):
        print(f"FOUND: {p}")
        break
else:
    print("NOT FOUND")
