# Hikmet — Backend

Din Kültürü ve Ahlak Bilgisi (DKAB) dersine yönelik bilgi yarışması oyununun
NestJS + Prisma + PostgreSQL tabanlı backend servisi.

## Gereksinimler

- [Node.js](https://nodejs.org/) v18 veya üzeri
- [PostgreSQL](https://www.postgresql.org/) v14 veya üzeri (lokal kurulum ya da Docker)
- npm

## Kurulum

### 1. Bağımlılıkları yükle

```bash
npm install
```

### 2. Ortam değişkenlerini ayarla

`.env.example` dosyasını `.env` olarak kopyala (zaten mevcutsa düzenle) ve
`DATABASE_URL`'i kendi PostgreSQL bağlantı bilgilerinle güncelle:

```bash
cp .env.example .env
```

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/hikmet?schema=public"
```

### 3. PostgreSQL veritabanını oluştur

Lokal PostgreSQL kuruluysa:

```bash
createdb hikmet
```

Docker ile çalıştırmak istersen:

```bash
docker run --name hikmet-postgres \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=hikmet \
  -p 5432:5432 \
  -d postgres:16
```

### 4. Prisma migration'larını çalıştır

`schema.prisma` içindeki tabloları (`admins`, `questions`, `answers`, `gamers`,
`leaderboard_entries`) veritabanında oluşturur:

```bash
npx prisma migrate dev --name init
```

Prisma Client'ı (yeniden) üretmek için:

```bash
npx prisma generate
```

> Şema değiştiğinde tekrar `npx prisma migrate dev --name <açıklama>` çalıştırman yeterli.

### 5. Uygulamayı çalıştır

```bash
# development (watch mode)
npm run start:dev

# production build
npm run build
npm run start:prod
```

API varsayılan olarak `http://localhost:3000` üzerinde ayağa kalkar.

## Veritabanını görüntüleme

Prisma Studio ile veritabanındaki kayıtları tarayıcıdan inceleyebilirsin:

```bash
npx prisma studio
```

## Kullanılabilir scriptler

| Komut | Açıklama |
| --- | --- |
| `npm run start:dev` | Geliştirme sunucusu (watch mode) |
| `npm run build` | Production build (`dist/`) |
| `npm run start:prod` | Build edilmiş uygulamayı çalıştırır |
| `npm run lint` | ESLint kontrolü |
| `npm run test` | Unit testler |
| `npm run test:e2e` | E2E testler |
| `npx prisma migrate dev` | Şema değişikliklerini veritabanına uygular |
| `npx prisma generate` | Prisma Client'ı şemadan üretir |
| `npx prisma studio` | Veritabanını tarayıcıdan görüntüler |

## Veritabanı Şeması

| Tablo | Açıklama |
| --- | --- |
| `admins` | Soru/cevap yönetimi yapan yöneticiler (`name`, `password_hash`) |
| `questions` | Yarışma soruları (`text`, `level`, `created_by_id → admins`) |
| `answers` | Sorulara ait cevap şıkları (`text`, `is_correct`, `question_id → questions`) |
| `gamers` | Oyunu oynayan kullanıcılar (`name`, `played_at`) |
| `leaderboard_entries` | Skor tablosu kayıtları (`score`, `played_at`, `gamer_id → gamers`) |

Tüm tablolarda `id` (UUID), `created_at` ve `updated_at` alanları bulunur.
İsimlendirme ve diğer kurallar için bkz. [`DB_STANDARDS.md`](../DB_STANDARDS.md).

## API Response Formatı

Tüm endpoint'ler aşağıdaki formatta yanıt döner:

```json
{
  "data": {},
  "error": null,
  "status": 200
}
```
