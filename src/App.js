import React from 'react';
import './App.css';

function App() {
  const azureServices = [
    { name: 'Virtual Machines', description: 'Linux and Windows virtual machines' },
    { name: 'App Service', description: 'Managed platform for web apps' },
    { name: 'Azure Functions', description: 'Serverless compute service' },
    { name: 'Azure SQL Database', description: 'Managed relational SQL database service' },
    { name: 'Azure Cosmos DB', description: 'Globally distributed, multi-model database' },
    { name: 'Azure Storage', description: 'Massively scalable object storage' },
  ];

  return (
    <div className="App">
      <header className="App-header">
        <h1>Azure Services</h1>
      </header>
      <main className="App-main">
        <div className="service-list">
          {azureServices.map(service => (
            <div className="service-card" key={service.name}>
              <h2>{service.name}</h2>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </main>
      <footer className="App-footer">
        <p>&copy; 2025 Azure Services App</p>
      </footer>
    </div>
  );
}

export default App;