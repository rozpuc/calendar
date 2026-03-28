$(document).ready(function () {

  var $activeCell = null;

  // dark mode
  $('#dark-mode-toggle').on('click', function () {
    var isDark = !$('body').hasClass('dark-mode');
    $('body').toggleClass('dark-mode', isDark);
    $(this).find('.toggle-icon').html(isDark ? '&#9728;' : '&#9790;');
  });

  // budowanie karty
  function buildCard(title, desc) {
    var $card = $('<article class="event-card">');

    var $titleBtn = $('<button>', {
      'class'        : 'event-title-btn',
      type           : 'button',
      'aria-expanded': 'false'
    }).append(
      $('<span class="event-title-text">').text(title)
    );

    var $desc = $('<div class="event-description">').text(desc || '(brak opisu)');
    var $footer = $('<div class="event-footer">').append(
      $('<button>', { 'class': 'delete-event-btn', type: 'button', 'aria-label': 'Usuń wydarzenie: ' + title }).html('x Usuń')
    );
    $card.append($titleBtn, $desc, $footer);
    return $card;
  }

  // dodawanie wydarzenia
  $(document).on('click', '.plus', function () {
    $activeCell = $(this).closest('td');
    $('#event-title').val('');
    $('#event-description').val('');
    $('#addEventModal').modal('show');
  });

  $('#addEventModal').on('shown.bs.modal', function () {
    $('#event-title').trigger('focus');
  });

  $('#addEventModal').on('hidden.bs.modal', function () {
    if ($activeCell) $activeCell.find('.plus').trigger('focus');
  });

  $('#save-event').on('click', doSaveEvent);

  $('#event-title').on('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); doSaveEvent(); }
  });

  function doSaveEvent() {
    var title = $('#event-title').val().trim();
    if (!title) {
      $('#event-title').trigger('focus');
      return;
    }
    var desc = $('#event-description').val().trim();
    $activeCell.find('.events-container').append(buildCard(title, desc));
    $('#addEventModal').modal('hide');
  }

  // rozwijanie opisu
  $(document).on('click', '.event-title-btn', function () {
    var $card = $(this).closest('.event-card');
    $card.toggleClass('expanded');
    $(this).attr('aria-expanded', String($card.hasClass('expanded')));
    $card.find('.event-description').slideToggle(180);
  });

  // usuwanie wydarzenia
  $(document).on('click', '.delete-event-btn', function () {
    var $td = $(this).closest('td');
    $(this).closest('.event-card').slideUp(180, function () {
      $(this).remove();
    });
    $td.find('.plus').trigger('focus');
  });

});
