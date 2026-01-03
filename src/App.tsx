import { Routes, Route } from 'react-router-dom';
import { RootLayout } from '@presentation/layouts/RootLayout';
import { GamePage } from '@presentation/pages/GamePage';         // <--- Check this import
import { SetupGamePage } from '@presentation/pages/game/SetupGamePage';
import { SeederPage } from '@presentation/pages/admin/SeederPage';
import {GameSummaryPage} from "@presentation/pages/game/GameSummaryPage.tsx";
import {DashboardPage} from "@presentation/pages/DashboardPage.tsx";

function App() {
    return (
        <Routes>
            <Route path="/" element={<RootLayout />}>
                <Route index element={<DashboardPage />} />

                {/* 1. The Setup Page (Must be before dynamic ID) */}
                <Route path="game/new" element={<SetupGamePage />} />

                {/* 2. The Active Game Page (This is likely missing or incorrect) */}
                <Route path="game/:gameId" element={<GamePage />} />

                <Route path="game/:gameId/summary" element={<GameSummaryPage />} />

                <Route path="admin/seed" element={<SeederPage />} />
            </Route>
        </Routes>
    );
}

export default App;