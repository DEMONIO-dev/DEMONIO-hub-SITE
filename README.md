
# ◈ DEMONIO Hub

### One Hub. Essential Tools. Zero Friction.

A free, lightweight, privacy-focused web utility platform for developers and everyday users.

DEMONIO Hub brings useful digital tools together in one place — no registration, no subscriptions, and no unnecessary complexity.

> Your workflow deserves better tools. Your privacy deserves better protection.

## ✨ Features

- Free access to public tools.
- No account or registration required.
- Browser-based utility processing.
- Responsive web interface.
- Dedicated pages for each tool.
- Integrated administration dashboard.
- Editable website content.
- Enable or disable tools from the admin dashboard.
- Secure administrator authentication.

## 🛠️ Available Tools

| Tool | Description |
|---|---|
| Password Generator | Generate customizable random passwords. |
| JSON Formatter | Format, minify, and validate JSON. |
| Text Toolkit | Analyze and transform text. |
| Unit Converter | Convert length, weight, and temperature. |
| Base64 / URL Encoder | Encode and decode text. |

## 🔒 Privacy First

DEMONIO Hub is designed with privacy in mind.

- Public utility operations run locally in the browser.
- Password generation uses the Web Crypto API.
- Text processing does not require uploading user input.
- No account is required to use public tools.

Normal website requests still communicate with the server.

## ⚙️ Admin Dashboard

The administration dashboard provides tools to manage:

- Website name and homepage content.
- Announcement banners.
- About page content.
- Contact information.
- Public tool availability.

Website content is stored in `data/content.json`.

Administrator access is configured through `ADMIN_PATH`.

## 🔐 Security

The project includes:

- bcryptjs password hashing.
- Helmet security headers.
- Express Rate Limiting.
- CSRF protection.
- Express session authentication.
- HttpOnly and SameSite cookies.
- Production secure-cookie support.

Production deployments require HTTPS, strong environment secrets, and a persistent session store.

## 💻 Technology Stack

**Backend**
- Node.js
- Express.js

**Frontend**
- HTML5
- CSS3
- Vanilla JavaScript
- EJS

**Security**
- bcryptjs
- express-session
- express-rate-limit
- Helmet
- dotenv

## 📁 Project Structure

```text
demonio-hub/
├── config/
├── data/
├── middleware/
├── public/
│   ├── css/
│   └── js/
│       └── tools/
├── routes/
├── scripts/
├── views/
├── .env.example
├── .gitignore
├── LICENSE
├── package.json
└── server.js
```

## 🚀 Getting Started

### Requirements

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/demonio-hub.git
```

### 2. Enter the project directory

```bash
cd demonio-hub
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

```bash
cp .env.example .env
```

Configure your `.env` file with your own secure values.

### 5. Create an administrator account

```bash
npm run create-admin
```

### 6. Start the server

```bash
npm start
```

Open:

```text
http://localhost:3000
```

## ⚙️ Environment Variables

| Variable | Description |
|---|---|
| PORT | Server port |
| NODE_ENV | Application environment |
| SESSION_SECRET | Session signing secret |
| ADMIN_PATH | Custom admin route |
| TRUST_PROXY | Reverse proxy configuration |

Example:

```env
PORT=3000
NODE_ENV=development
SESSION_SECRET=your-secure-secret
ADMIN_PATH=your-private-admin-path
TRUST_PROXY=false
```

**Never commit your real `.env` file or administrator credentials.**

## 🌍 Deployment

DEMONIO Hub requires a Node.js-compatible hosting provider.

Supported hosting options include:

- Render
- Railway
- VPS
- Linux servers

GitHub Pages cannot run the Express backend.

## 🧩 Future Development

Potential future improvements:

- More developer utilities.
- Improved administration features.
- Additional privacy-focused tools.
- Performance optimizations.
- Automated testing.
- Improved mobile experience.

## 🤝 Contributing

Contributions and suggestions are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Test your implementation.
5. Submit a pull request.

## 📄 License

This project is licensed under the MIT License.

See [LICENSE](LICENSE) for details.

---

<p align="center">
  <strong>DEMONIO HUB</strong><br>
  One Hub. Essential Tools. Zero Friction.
</p>
