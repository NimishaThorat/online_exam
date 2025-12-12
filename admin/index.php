<?php 
    $filepath = realpath(dirname(__FILE__));
	include_once ($filepath.'/inc/header.php');
?>
<style>
.adminpanel{width: 500px;color: #999;margin: 30px auto 0;padding: 50px;border: 1px solid #ddd;}	

</style>
// for timer (nimisha)
<div style="float:right; font-size:20px; font-weight:bold;">
    Time Left: <span id="timer">02:00</span>
</div>

<div class="main">
<h1>Admin Panel</h1>

<div class="adminpanel">
	<h2>Welcome To Control Admin Panel</h2>
	<p>You can manage your user and online exam system from here....</p>

</div>

	
</div>
<?php include 'inc/footer.php'; ?>