# Backend Geliştirme Standartları

## Mimari

Her modül üç katmandan oluşur:

```
Controller → Service → Repository
```

Katmanlar arası erişim sadece bu sırayla olur.
Controller, Repository'e doğrudan erişemez.

---

## Katman Sorumlulukları

**Controller**
- HTTP isteğini karşılar
- Request verisini Data Object'e map eder
- Map edilmiş Data Object'i Service'e iletir
- Service'ten dönen sonucu HTTP response olarak döner
- Business logic içermez

**Service**
- Data Object alır
- Business logic burada gerçekleşir
- Repository'i çağırır
- Controller'a sonuç döner
- HTTP katmanını bilmez (request/response içermez)

**Repository**
- Sadece veritabanı işlemlerini içerir (Prisma)
- Veri okur ve yazar
- Business logic içermez
- Service dışında hiçbir katman tarafından çağrılamaz

---

## Dosya İsimlendirme

```
questions.controller.ts
questions.service.ts
questions.repository.ts
```

---

## Data Object Kuralları

- Her controller metodu kendi Data Object'ini tanımlar
- Map dönüşümü controller metodunun içinde yapılır
- Data Object isimleri ne yaptığını açıkça belirtir

```typescript
// Doğru
createQuestionData
updateQuestionData

// Yanlış
data
payload
obj
```

---

## Örnek Akış

```typescript
// controller
@Post()
async create(@Body() body: CreateQuestionRequest) {
  const createQuestionData = {
    text: body.text,
    optionA: body.option_a,
    optionB: body.option_b,
    level: body.level,
  }
  return this.questionsService.create(createQuestionData)
}

// service
async create(data: CreateQuestionData) {
  // business logic buraya
  return this.questionsRepository.create(data)
}

// repository
async create(data: CreateQuestionData) {
  return this.prisma.question.create({ data })
}
```

---

## Kurallar

- Controller → Service → Repository sırası zorunludur
- Map dönüşümleri controller metodunun içinde yapılır, ayrı bir yere taşınmaz
- Her katman sadece bir alt katmanı çağırır
- Repository metotları sadece Prisma sorgusu içerir, başka bir şey içermez
- Service metotları HTTP'ye ait hiçbir nesne içermez (Request, Response, Headers vb.)