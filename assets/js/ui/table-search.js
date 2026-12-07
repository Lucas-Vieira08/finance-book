const normalizeText = (value) =>
  String(value ?? '')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();

export function createTableSearch({ input, clearButton, tbody, colspan = 5 }) {
  const $ = window.jQuery;

  if (!$ || !input || !tbody) {
    return null;
  }

  const $input = $(input);
  const $clear = clearButton ? $(clearButton) : null;
  const $tbody = $(tbody);

  const getRows = () => $tbody.children('tr').not('.fb-empty-row');

  const removeEmptyResult = () => $tbody.children('tr.fb-search-empty').remove();

  const appendEmptyResult = () => {
    const $empty = $('<div>').addClass('fb-empty');

    $empty.append(
      $('<span>').addClass('fb-empty-icon').append($('<i>').addClass('bi bi-search').attr('aria-hidden', 'true')),
      $('<p>').addClass('fb-empty-title').text('Nenhum resultado encontrado'),
      $('<p>').addClass('fb-empty-text').text('Tente outro termo ou limpe a busca.')
    );

    $tbody.append(
      $('<tr>').addClass('fb-empty-row fb-search-empty').append($('<td>').attr('colspan', colspan).addClass('fb-empty-cell').append($empty))
    );
  };

  const apply = () => {
    const term = normalizeText($input.val());
    const $rows = getRows();

    removeEmptyResult();

    if (!term) {
      $rows.removeClass('d-none');
      return;
    }

    if (!$rows.length) {
      return;
    }

    let matches = 0;

    $rows.each((_, row) => {
      const rowMatches = normalizeText($(row).text()).includes(term);
      $(row).toggleClass('d-none', !rowMatches);

      if (rowMatches) {
        matches += 1;
      }
    });

    if (!matches) {
      appendEmptyResult();
    }
  };

  const clear = () => {
    $input.val('');
    $input.trigger('input');
    $input.trigger('focus');
  };

  $input.on('input search', apply);

  if ($clear) {
    $clear.on('click', clear);
  }

  apply();

  return { apply, clear };
}
