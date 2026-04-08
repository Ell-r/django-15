@echo off

REM ==== API ====
cd post-api\post
docker build -t django-api-p32 .
docker tag django-api-p32:latest ellr2/django-api-p32:latest
docker push ellr2/django-api-p32:latest

REM ==== WEB ====
cd ..\..\myapi
docker build -t myapi --build-arg VITE_API_BASE_URL=http://3.126.91.162:4512 .
docker tag myapi:latest ellr2/my-post:latest
docker push ellr2/my-post:latest

echo DONE
pause