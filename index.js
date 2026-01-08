const express = require('express');
const app = express();

app.use(express.json());

const usersRoutes = require('./routes/users');
const communitiesRoutes = require('./routes/communities');

app.get('/', (req, res) => {
  res.json({ message: "Server is running successfully" });
});

app.use('/users', usersRoutes);
app.use('/communities', communitiesRoutes);

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

const PORT = 4000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

module.exports = app;

