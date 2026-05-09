// local
import styles from './ContentTable.module.css';

// react
import { useState } from 'react';

// material ui
import {
    Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TablePagination
} from '@mui/material';

// react 
import {
    MdOutlineImage,
    MdPlayCircleOutline,
} from 'react-icons/md';

const ContentTable = ({ data }) => {
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const emptyRows = rowsPerPage - Math.min(rowsPerPage, data.length - page * rowsPerPage);

    return (
        <div className={styles.tableWrapper}>
            <TableContainer className={styles.tableContainer}>
                <Table sx={{ minWidth: 650 }} aria-label="content performance table">
                    <TableHead>
                        <TableRow>
                            <TableCell className={styles.tableHeadCell}>ASSET</TableCell>
                            <TableCell className={styles.tableHeadCell} align="center">TYPE</TableCell>
                            <TableCell className={styles.tableHeadCell} align="right">LIKES</TableCell>
                            <TableCell className={styles.tableHeadCell} align="right">COMMENTS</TableCell>
                            <TableCell className={styles.tableHeadCell} align="right">SHARES</TableCell>
                            <TableCell className={styles.tableHeadCell} align="right">SAVES</TableCell>
                            <TableCell className={styles.tableHeadCell} align="center">SCORE</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {data.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => (
                            <TableRow key={row.id} className={styles.tableRow}>
                                <TableCell className={styles.tableCell}>
                                    <div className={styles.assetFlex}>
                                        <div>
                                            <p className={styles.assetTitle}>{row.title}</p>
                                            <p className={styles.assetDate}>{row.date}</p>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell className={styles.tableCell} align="center">
                                    {row.type === 'video' ? 
                                        <div className={`${styles.typeIconWrapper} ${styles.typeVideo}`}>
                                            <MdPlayCircleOutline className={styles.typeIconIcon} />
                                        </div> : 
                                        <div className={`${styles.typeIconWrapper} ${styles.typeImage}`}>
                                            <MdOutlineImage className={styles.typeIconIcon} />
                                        </div>
                                    }
                                </TableCell>
                                <TableCell className={styles.tableCell} align="right">{row.likes.toLocaleString()}</TableCell>
                                <TableCell className={styles.tableCell} align="right">{row.comments.toLocaleString()}</TableCell>
                                <TableCell className={styles.tableCell} align="right">{row.shares.toLocaleString()}</TableCell>
                                <TableCell className={styles.tableCell} align="right">{row.saves.toLocaleString()}</TableCell>
                                <TableCell className={styles.tableCell} align="center">
                                    <span className={`${styles.scoreBadge} ${styles[row.score.toLowerCase()]}`}>
                                        {row.score}
                                    </span>
                                </TableCell>
                            </TableRow>
                        ))}
                        {emptyRows > 0 && (
                            <TableRow style={{ height: 75 * emptyRows }}>
                                <TableCell colSpan={7} style={{ borderBottom: 'none' }} />
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
            <TablePagination
                rowsPerPageOptions={[5, 10, 25]}
                component="div"
                count={data.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
                className={styles.pagination}
                sx={{
                    color: 'var(--color-text-secondary)',
                    borderTop: '1px solid var(--color-surface-variant)',
                    '.MuiTablePagination-selectIcon': { color: 'var(--color-text-secondary)' },
                    '.MuiIconButton-root': { color: 'var(--color-on-surface)' }
                }}
            />
        </div>
    );
};

export default ContentTable;
