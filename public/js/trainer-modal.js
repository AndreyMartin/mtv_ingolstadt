// Trainer-Daten
const trainerData = {
    'D1-Jun.': [
        { name: 'Elvis Tatarevic', email: 'brdzo@web.de', phone: '01738157592' }
    ],
    'D2-Jun.': [
        { name: 'Daniel Matasic', email: 'danimokhsa@web.de', phone: '17620512614' },
        { name: 'Gerry Grund', email: 'loregen_grund@yahoo.de', phone: '015787514234' }
    ],
    'C2-Jun.': [
        { name: 'Karl Ettinger', email: 'mail@karl-ettinger.de', phone: '01792019956' },
        { name: 'Martin Erte', email: 'martin.erte@gmx.de', phone: '016099149556' }
    ],
    'B-jun./w.': [
        { name: 'Furkan Özarslan', email: 'furkan.ozarslan1907@gmail.com', phone: '0176 19072023' }
    ],
    'Damen': [
        { name: 'Furkan Özarslan', email: 'furkan.ozarslan1907@gmail.com', phone: '0176 19072023' }
    ],
    'E2-Jun.': [
        { name: 'Fabian Reichenberger', email: 'fabio612@hotmail.de', phone: '015162313935' },
        { name: 'Wolfgang Schirkonger (Jentner)', email: 'wolfgangjentner@web.de', phone: '01738192385' }
    ],
    'E3-Jun.': [
        { name: 'Adi Hodzic', email: 'adi-hodzic@web.de', phone: '01729236716' },
        { name: 'Nedim Ramic', email: 'nedox87@web.de', phone: '015231961157' }
    ],
    'Herren': [
        { name: 'Luis Javier Gonzales Martin', email: 'lujagomar23@gmail.com', phone: '+34 681043553' },
        { name: 'Alfred Stolz', email: 'alfredstolz@gmx.de', phone: '01702744889' },
        { name: 'Harun Hüdaverdi', email: 'haruninho@hotmail.de', phone: '01741878881' },
        { name: 'Deniz Aydin', email: 'denizaydin1000@gmail.com', phone: '017645634026' }
    ],
    'E-4': [
        { name: 'Victor Balanica', email: 'vicord20011@gmail.com', phone: '015222903931' }
    ],
    'F-Jun.': [
        { name: 'Ismael Khan', email: 'ismaelkhan.in@gmail.com', phone: '01706928663' },
        { name: 'Mohammad Zamiri', email: 'hanif.zamiri04@gmail.com', phone: '017636322015' }
    ],
    'C1-Jun.': [
        { name: 'Ivica Sucur', email: 'ivica.sucur83@gmail.com', phone: '01631546467' },
        { name: 'Tarik Boudjkhi', email: 'tarik.boudjkhi@gmail.com', phone: '015566299056' }
    ],
    'E1-Jun.': [
        { name: 'Vahdet Demir', email: 'vahdet_demir@live.de', phone: '01724250676' }
    ],
    'C3-Jun.': [
        { name: 'Andrey Martin', email: 'andrey.martin@gmail.com', phone: '015202001408' },
        { name: 'Jana Marlow', email: 'jana.marlow@gmx.de', phone: '01741637551' },
        { name: 'Julian Montsch', email: 'julianmontsch20@gmail.com', phone: '017674483514' }
    ],
    'AH-MTV': [
        { name: 'Alte Herren', email: 'Keine E-Mail verfügbar', phone: 'Keine Telefonnummer verfügbar' }
    ],
    'G-Jun.': [
        { name: 'G-Jugend', email: 'Keine E-Mail verfügbar', phone: 'Keine Telefonnummer verfügbar' }
    ]
};

// Modal-Funktionen
function showTrainerInfo(teamName) {
    console.log('showTrainerInfo called for:', teamName);
    
    const modal = document.getElementById('trainerModal');
    const modalTeamName = document.getElementById('modalTeamName');
    const modalTrainerInfo = document.getElementById('modalTrainerInfo');
    
    if (!modal || !modalTeamName || !modalTrainerInfo) {
        console.error('Modal elements not found');
        return;
    }
    
    modalTeamName.textContent = teamName;
    
    const trainers = trainerData[teamName] || [];
    let trainerHTML = '';
    
    if (trainers.length === 0) {
        trainerHTML = '<p>Keine Trainer-Informationen verfügbar.</p>';
    } else {
        trainers.forEach(trainer => {
            trainerHTML += `
                <div class="trainer-card">
                    <h4>${trainer.name}</h4>
                    <div class="trainer-contact">
                        <p><strong>E-Mail:</strong> <a href="mailto:${trainer.email}">${trainer.email}</a></p>
                        <p><strong>Telefon:</strong> ${trainer.phone}</p>
                    </div>
                </div>
            `;
        });
    }
    
    modalTrainerInfo.innerHTML = trainerHTML;
    modal.style.display = 'block';
    console.log('Modal should be visible now');
}

// Modal schließen
function closeModal() {
    document.getElementById('trainerModal').style.display = 'none';
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, setting up modal listeners');
    
    const modal = document.getElementById('trainerModal');
    const closeBtn = document.querySelector('.close');
    const testBtn = document.getElementById('testModalBtn');
    
    if (!modal) {
        console.error('Modal not found');
        return;
    }
    
    // Close button
    if (closeBtn) {
        closeBtn.onclick = function() {
            console.log('Close button clicked');
            closeModal();
        };
    }
    
    // Test button
    if (testBtn) {
        testBtn.onclick = function() {
            console.log('Test button clicked');
            showTrainerInfo('D1-Jun.');
        };
    }
    
    // Click outside modal to close
    window.onclick = function(event) {
        if (event.target === modal) {
            console.log('Clicked outside modal, closing');
            closeModal();
        }
    };
    
    // Add click listeners to all team tags
    const teamTags = document.querySelectorAll('.team-tag.clickable');
    teamTags.forEach(tag => {
        tag.addEventListener('click', function() {
            const teamName = this.textContent.trim();
            console.log('Team tag clicked:', teamName);
            showTrainerInfo(teamName);
        });
    });
    
    console.log('Modal listeners set up successfully');
    console.log('Found', teamTags.length, 'clickable team tags');
});
