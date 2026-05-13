    <?php
    // Just a simple php to get the api running
    header('Content-Type: application/json');
    $jsonData = file_get_contents('data.json');
    echo $jsonData;
    ?>
    