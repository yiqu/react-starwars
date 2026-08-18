import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import { StarwarsFilm } from "src/shared/models/starwars.model";
import DateDisplay from "src/shared/components/date/DateDisplay";

export interface AllFilmsTableProps {
  films: StarwarsFilm[];
}

const COLUMNS = [ "Title", "Episode", "Director", "Release Date" ];

export default function AllFilmsTable({ films }: AllFilmsTableProps) {

  const getFilmId = (film: StarwarsFilm): string => {
    const url: string = film.url;
    const segments = url.split("/");
    return segments[segments.length - 1];
  };

  return (
    <Paper elevation={ 1 } sx={ { width: '100%' } }>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              {
                COLUMNS.map((col) => {
                  return <TableCell key={ col } sx={ { fontWeight: 700 } }>{ col }</TableCell>;
                })
              }
            </TableRow>
          </TableHead>
          <TableBody>
            {
              films.map((film: StarwarsFilm) => {
                const filmId = getFilmId(film);
                return (
                  <TableRow key={ filmId }>
                    <TableCell>
                      <Typography component={ Link } to={ `./${filmId}` } sx={ { fontWeight: 500 } }>
                        { film.title }
                      </Typography>
                    </TableCell>
                    <TableCell>{ film.episode_id }</TableCell>
                    <TableCell>{ film.director }</TableCell>
                    <TableCell>
                      <DateDisplay date={ film.release_date } format="MMM Do YYYY" />
                    </TableCell>
                  </TableRow>
                );
              })
            }
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}
