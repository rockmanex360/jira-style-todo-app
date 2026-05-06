import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import Tabs from '@mui/material/Tabs'
import Tab from '@mui/material/Tab'
import InputBase from '@mui/material/InputBase'
import IconButton from '@mui/material/IconButton'
import FilterListIcon from '@mui/icons-material/FilterList'
import SearchIcon from '@mui/icons-material/Search'
import './BoardHeader.css'
import { Button } from '@mui/material'
import AddIcon from '@mui/icons-material/Add';

interface BoardHeaderProps {
  onModalOpen: () => void;
}

export default function BoardHeader({ onModalOpen }: BoardHeaderProps) {
  return (
    <Box className="board-header">
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 0.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography variant="h5" className="board-header-title">
            JirEnd Board
          </Typography>
          <Tabs value={0} className="board-header-tabs">
            <Tab label="Board" className="board-header-tab" />
            <Tab label="History" className="board-header-tab" />
          </Tabs>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box className="board-header-search">
            <SearchIcon className="board-header-search-icon" />
            <InputBase
              placeholder="Filter issues..."
              className="board-header-search-input"
              inputProps={{ 'aria-label': 'filter issues' }}
            />
          </Box>

          <IconButton size="small" className="board-header-filter-btn">
            <FilterListIcon sx={{ fontSize: 20 }} />
          </IconButton>

          <Button variant='contained' disableElevation onClick={onModalOpen}>
            <AddIcon fontSize='small' style={{marginRight: "2px"}} />Create
          </Button>
        </Box>
      </Box>
    </Box>
  )
}
