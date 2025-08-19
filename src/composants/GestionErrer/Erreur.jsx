import React, { useState, useEffect } from 'react';

function Erreur({ message }) {
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setVisible(false);
        }, 3000); // Le message s'affiche pendant 3 secondes
        return () => clearTimeout(timer); // Nettoyer le timer si le composant est démonté
    }, []);

    return (
        visible && (
            <div
                style={{
                    position: 'absolute',
                    top: '50px',
                    right: '20px',
                    backgroundColor: '#f44336',
                    color: 'white',
                    padding: '10px 20px',
                    borderRadius: '5px',
                    boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)',
                    zIndex: 9999,
                    fontSize: '14px',
                }}
            >
                {message}
            </div>
        )
    );
}

function Success({ message }) {
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setVisible(false);
        }, 2000); // Le message s'affiche pendant 3 secondes
        return () => clearTimeout(timer); // Nettoyer le timer si le composant est démonté
    }, []);

    return (
         visible && (
            <div
                style={{
                    position: 'absolute',
                    top: '50px',
                    right: '20px',
                    backgroundColor: '#4CAF50',
                    color: 'white',
                    padding: '10px 20px',
                    borderRadius: '5px',
                    boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)',
                    zIndex: 9999,
                    fontSize: '14px',
                }}
            >
                {message}
            </div>
         )
    );
}

export { Erreur, Success };
