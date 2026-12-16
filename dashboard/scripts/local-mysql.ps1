param([switch]$Stop)
$ErrorActionPreference='Stop'
$dashboardRoot=Split-Path $PSScriptRoot -Parent
$workspaceRoot=Split-Path (Split-Path $dashboardRoot -Parent) -Parent
$mysqlBase=Join-Path $workspaceRoot '.local/mysql-8.4.13-winx64'
$mysqlData=Join-Path $workspaceRoot '.local/mysql-data'
if($Stop) {
 $dbProcessFile=Join-Path $workspaceRoot '.local/mysql-process.txt'
 if(Test-Path $dbProcessFile) {
  $dbProcessId=[int](Get-Content -LiteralPath $dbProcessFile)
  $dbProcess=Get-Process -Id $dbProcessId -ErrorAction SilentlyContinue
  if($dbProcess -and $dbProcess.Path -eq (Join-Path $mysqlBase 'bin/mysqld.exe')) {
   # Use the isolated instance's saved root client config for a graceful shutdown.
   & (Join-Path $mysqlBase 'bin/mysqladmin.exe') "--defaults-extra-file=$workspaceRoot/.local/mysql-root.cnf" --host=127.0.0.1 --port=3307 shutdown
  }
 }
 exit
}
if(!(Test-Path (Join-Path $mysqlBase 'bin/mysqld.exe'))){throw 'Portable MySQL not installed in .local.'}
$mysqlArguments=@('--no-defaults',"--basedir=$mysqlBase","--datadir=$mysqlData",'--bind-address=127.0.0.1','--port=3307','--mysqlx=OFF',"--log-error=$workspaceRoot/.local/mysql-error.log")
$existingListener=Get-NetTCPConnection -LocalPort 3307 -State Listen -ErrorAction SilentlyContinue
if(!$existingListener){
 $dbProcess=Start-Process -FilePath (Join-Path $mysqlBase 'bin/mysqld.exe') -ArgumentList $mysqlArguments -WindowStyle Hidden -PassThru
 $dbProcess.Id | Set-Content -LiteralPath (Join-Path $workspaceRoot '.local/mysql-process.txt')
}
Write-Host 'MySQL local endpoint: 127.0.0.1:3307'
Write-Host 'Run: php artisan serve --host=127.0.0.1 --port=8000'
